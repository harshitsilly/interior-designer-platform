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

const ESTIMATE_STATUSES = [
  "DRAFT",
  "SUBMITTED",
  "APPROVED",
  "REJECTED",
] as const;

const updateEstimateSchema = z
  .object({
    title: z.string().trim().min(1).optional(),
    notes: z.string().trim().optional().nullable(),
    amount: z.coerce.number().positive().optional(),
    status: z.enum(ESTIMATE_STATUSES).optional(),
  })
  .strict()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field is required",
  });

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ estimateId: string }> },
) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  try {
    const { estimateId } = await context.params;
    const existing = await prisma.estimate.findUnique({
      where: { id: estimateId },
      select: {
        id: true,
        projectId: true,
        project: { select: { contractorId: true } },
      },
    });

    if (!existing) return jsonError("Estimate not found", 404);

    const ownerError = requireProjectContractor(sessionResult.user, {
      contractorId: existing.project.contractorId,
    });
    if (ownerError) return ownerError;

    const body = updateEstimateSchema.parse(await request.json());

    const estimate = await prisma.estimate.update({
      where: { id: estimateId },
      data: {
        ...(body.title !== undefined ? { title: body.title } : {}),
        ...(body.notes !== undefined ? { notes: body.notes } : {}),
        ...(body.amount !== undefined ? { amount: body.amount } : {}),
        ...(body.status !== undefined ? { status: body.status } : {}),
      },
    });

    return jsonOk(estimate);
  } catch (error) {
    return apiErrorResponse(error);
  }
}
