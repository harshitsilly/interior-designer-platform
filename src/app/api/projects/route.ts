import {canDesign} from "@/lib/plan-access";
import { NextRequest } from "next/server";
import { z } from "zod";

import {
  apiErrorResponse,
  knownClient,
  jsonError,
  jsonOk,
  parsePagination,
  projectVisibilityWhere,
  requireAnyRole,
  requireSessionUser,
} from "@/app/api/_utils";
import { prisma } from "@/lib/prisma";

const PROJECT_STATUSES = [
  "PLANNING",
  "ACTIVE",
  "ON_HOLD",
  "COMPLETED",
  "CANCELLED",
] as const;

const projectStatusSchema = z.enum(PROJECT_STATUSES);

const createProjectSchema = z
  .object({
    name: z.string().trim().min(1),
    description: z.string().trim().optional().nullable(),
    status: projectStatusSchema.optional(),
    contractorId: z.string().trim().optional().nullable(),
    clientUserId: z.string().trim().optional().nullable(),
  })
  .strict();

const listProjectQuerySchema = z
  .object({
    status: projectStatusSchema.optional(),
    contractorId: z.string().trim().optional(),
    clientUserId: z.string().trim().optional(),
  })
  .strict();

export async function GET(request: NextRequest) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  try {
    const query = listProjectQuerySchema.parse({
      status: request.nextUrl.searchParams.get("status") ?? undefined,
      contractorId:
        request.nextUrl.searchParams.get("contractorId") ?? undefined,
      clientUserId:
        request.nextUrl.searchParams.get("clientUserId") ?? undefined,
    });

    const { skip, take, page, limit } = parsePagination(request);

    const projects = await prisma.project.findMany({
      where: {
        AND: [projectVisibilityWhere(sessionResult.user)],
        ...(query.status ? { status: query.status } : {}),
        ...(query.contractorId ? { contractorId: query.contractorId } : {}),
        ...(query.clientUserId ? { clientUserId: query.clientUserId } : {}),
      },
      skip,
      take,
      orderBy: { createdAt: "desc" },
    });

    return jsonOk({ items: projects, page, limit });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  const roleError = requireAnyRole(sessionResult.user, ["CONTRACTOR"]);
  if (roleError) return roleError;

  try {
    const body = createProjectSchema.parse(await request.json());

    if (body.contractorId != null && body.contractorId !== sessionResult.user.id)
      return jsonError("Project ownership cannot be transferred here.", 403);
    if (body.clientUserId != null && !(await knownClient(sessionResult.user.id, body.clientUserId)))
      return jsonError("Invite this client from the Team page first.", 403);

    const design=await canDesign(sessionResult.user.id);
    const project = await prisma.$transaction(async tx=>{
    const row=await tx.project.create({
      data: {
        name: body.name,
        description: body.description ?? null,
        status: body.status,
        contractorId: sessionResult.user.id,
        clientUserId: body.clientUserId ?? null,
      },
    });

    if(design&&row.status==="ACTIVE")await tx.$executeRaw`INSERT INTO interior_ops.project_programmes(project_id) VALUES(${row.id}) ON CONFLICT DO NOTHING`;
    return row;
    });
    return jsonOk({...project,canDesign:design},201);
  } catch (error) {
    return apiErrorResponse(error);
  }
}