import { NextRequest } from "next/server";
import { z } from "zod";

import {
  apiErrorResponse,
  jsonOk,
  parsePagination,
  projectVisibilityWhere,
  requireProjectAccess,
  requireProjectContractor,
  requireSessionUser,
} from "@/app/api/_utils";
import { prisma } from "@/lib/prisma";

const ESTIMATE_STATUSES = [
  "DRAFT",
  "SUBMITTED",
  "APPROVED",
  "REJECTED",
] as const;

const estimateStatusSchema = z.enum(ESTIMATE_STATUSES);

const listEstimateQuerySchema = z
  .object({
    projectId: z.string().trim().optional(),
    status: estimateStatusSchema.optional(),
  })
  .strict();

const createEstimateSchema = z
  .object({
    projectId: z.string().trim().min(1),
    title: z.string().trim().min(1),
    notes: z.string().trim().optional().nullable(),
    amount: z.coerce.number().positive(),
    status: estimateStatusSchema.optional(),
  })
  .strict();

export async function GET(request: NextRequest) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  try {
    const query = listEstimateQuerySchema.parse({
      projectId: request.nextUrl.searchParams.get("projectId") ?? undefined,
      status: request.nextUrl.searchParams.get("status") ?? undefined,
    });

    const { skip, take, page, limit } = parsePagination(request);

    const estimates = await prisma.estimate.findMany({
      where: {
        project: projectVisibilityWhere(sessionResult.user),
        ...(query.projectId ? { projectId: query.projectId } : {}),
        ...(query.status ? { status: query.status } : {}),
      },
      skip,
      take,
      orderBy: { createdAt: "desc" },
    });

    return jsonOk({ items: estimates, page, limit });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  try {
    const body = createEstimateSchema.parse(await request.json());

    const access = await requireProjectAccess(
      body.projectId,
      sessionResult.user,
    );
    if (!access.ok) return access.response;

    const ownerError = requireProjectContractor(
      sessionResult.user,
      access.project,
    );
    if (ownerError) return ownerError;

    const estimate = await prisma.estimate.create({
      data: {
        projectId: body.projectId,
        createdById: sessionResult.user.id,
        title: body.title,
        notes: body.notes ?? null,
        amount: body.amount,
        status: body.status,
      },
    });

    return jsonOk(estimate, 201);
  } catch (error) {
    return apiErrorResponse(error);
  }
}
