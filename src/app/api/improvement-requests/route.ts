import { NextRequest } from "next/server";
import { z } from "zod";

import {
  apiErrorResponse,
  jsonError,
  jsonOk,
  parsePagination,
  projectVisibilityWhere,
  requireAnyRole,
  requireProjectAccess,
  requireSessionUser,
} from "@/app/api/_utils";
import { prisma } from "@/lib/prisma";

const IMPROVEMENT_REQUEST_STATUSES = [
  "OPEN",
  "IN_REVIEW",
  "ACCEPTED",
  "REJECTED",
  "IMPLEMENTED",
] as const;

const improvementRequestStatusSchema = z.enum(IMPROVEMENT_REQUEST_STATUSES);

const listImprovementRequestQuerySchema = z
  .object({
    projectId: z.string().trim().optional(),
    status: improvementRequestStatusSchema.optional(),
  })
  .strict();

const createImprovementRequestSchema = z
  .object({
    projectId: z.string().trim().min(1),
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    mediaUrl: z.string().trim().url().optional().nullable(),
    status: improvementRequestStatusSchema.optional(),
  })
  .strict();

export async function GET(request: NextRequest) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  try {
    if (sessionResult.user.role === "LABOR") return jsonError("Forbidden", 403);
    const query = listImprovementRequestQuerySchema.parse({
      projectId: request.nextUrl.searchParams.get("projectId") ?? undefined,
      status: request.nextUrl.searchParams.get("status") ?? undefined,
    });

    const { skip, take, page, limit } = parsePagination(request);

    const requests = await prisma.improvementRequest.findMany({
      where: {
        project: projectVisibilityWhere(sessionResult.user),
        ...(query.projectId ? { projectId: query.projectId } : {}),
        ...(query.status ? { status: query.status } : {}),
      },
      skip,
      take,
      orderBy: { createdAt: "desc" },
    });

    return jsonOk({ items: requests, page, limit });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  const roleError = requireAnyRole(sessionResult.user, ["CONTRACTOR", "USER"]);
  if (roleError) return roleError;

  try {
    const body = createImprovementRequestSchema.parse(await request.json());

    const access = await requireProjectAccess(
      body.projectId,
      sessionResult.user,
    );
    if (!access.ok) return access.response;

    const requestRow = await prisma.improvementRequest.create({
      data: {
        projectId: body.projectId,
        requestedById: sessionResult.user.id,
        title: body.title,
        description: body.description,
        mediaUrl: body.mediaUrl ?? null,
        status: sessionResult.user.role === "USER" ? "OPEN" : body.status,
      },
    });

    return jsonOk(requestRow, 201);
  } catch (error) {
    return apiErrorResponse(error);
  }
}

