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

const INVOICE_STATUSES = [
  "DRAFT",
  "ISSUED",
  "PARTIALLY_PAID",
  "PAID",
  "OVERDUE",
  "CANCELLED",
] as const;

const updateInvoiceSchema = z
  .object({
    title: z.string().trim().min(1).optional(),
    notes: z.string().trim().optional().nullable(),
    amount: z.coerce.number().positive().optional(),
    status: z.enum(INVOICE_STATUSES).optional(),
    estimateId: z.string().trim().optional().nullable(),
  })
  .strict()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field is required",
  });

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ invoiceId: string }> },
) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  try {
    const { invoiceId } = await context.params;
    const existing = await prisma.invoice.findUnique({
      where: { id: invoiceId },
      select: {
        id: true,
        projectId: true,
        project: { select: { contractorId: true } },
      },
    });

    if (!existing) return jsonError("Invoice not found", 404);

    const ownerError = requireProjectContractor(sessionResult.user, {
      contractorId: existing.project.contractorId,
    });
    if (ownerError) return ownerError;

    const body = updateInvoiceSchema.parse(await request.json());

    if (body.estimateId) {
      const estimate = await prisma.estimate.findUnique({
        where: { id: body.estimateId },
        select: { id: true, projectId: true, status: true },
      });

      if (
        !estimate ||
        estimate.status !== "APPROVED" ||
        estimate.projectId !== existing.projectId
      ) {
        return jsonError("Estimate is invalid for this invoice project", 400);
      }
    }

    const invoice = await prisma.invoice.update({
      where: { id: invoiceId },
      data: {
        ...(body.title !== undefined ? { title: body.title } : {}),
        ...(body.notes !== undefined ? { notes: body.notes } : {}),
        ...(body.amount !== undefined ? { amount: body.amount } : {}),
        ...(body.status !== undefined ? { status: body.status } : {}),
        ...(body.estimateId !== undefined
          ? { estimateId: body.estimateId }
          : {}),
      },
    });

    return jsonOk(invoice);
  } catch (error) {
    return apiErrorResponse(error);
  }
}
