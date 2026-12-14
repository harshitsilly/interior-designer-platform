import { NextRequest } from "next/server";
import { z } from "zod";

import {
  apiErrorResponse,
  jsonError,
  jsonOk,
  requireProjectContractor,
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

const updateImprovementRequestSchema = z
  .object({
    title: z.string().trim().min(1).optional(),
    description: z.string().trim().min(1).optional(),
    mediaUrl: z.string().trim().url().optional().nullable(),
    status: z.enum(IMPROVEMENT_REQUEST_STATUSES).optional(),
    response: z.string().trim().optional().nullable(),
  })
  .strict()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field is required",
  });

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ requestId: string }> },
) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  try {
    const { requestId } = await context.params;

    const existing = await prisma.improvementRequest.findUnique({
      where: { id: requestId },
      select: {
        id: true,
        requestedById: true,
        project: { select: { contractorId: true, clientUserId: true } },
      },
    });

    if (!existing) return jsonError("Improvement request not found", 404);

    const body = updateImprovementRequestSchema.parse(await request.json());

    if (sessionResult.user.role === "CONTRACTOR") {
      const ownerError = requireProjectContractor(sessionResult.user, {
        contractorId: existing.project.contractorId,
      });
      if (ownerError) return ownerError;
    } else if (sessionResult.user.role !== "USER" || existing.project.clientUserId !== sessionResult.user.id ||
      sessionResult.user.id !== existing.requestedById || body.response !== undefined || body.status !== undefined) {
      return jsonError("Forbidden", 403);
    }

    const requestRow = await prisma.improvementRequest.update({
      where: { id: requestId },
      data: {
        ...(body.title !== undefined ? { title: body.title } : {}),
        ...(body.description !== undefined
          ? { description: body.description }
          : {}),
        ...(body.mediaUrl !== undefined ? { mediaUrl: body.mediaUrl } : {}),
        ...(body.status !== undefined ? { status: body.status } : {}),
        ...(body.response !== undefined ? { response: body.response } : {}),
      },
    });

    return jsonOk(requestRow);
  } catch (error) {
    return apiErrorResponse(error);
  }
}
