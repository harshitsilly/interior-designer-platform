import { NextRequest } from "next/server";
import { z } from "zod";

import {
  apiErrorResponse,
  jsonOk,
  parsePagination,
  jsonError,
  requireProjectAccess,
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

const invoiceStatusSchema = z.enum(INVOICE_STATUSES);

const listInvoiceQuerySchema = z
  .object({
    projectId: z.string().trim().optional(),
    estimateId: z.string().trim().optional(),
    status: invoiceStatusSchema.optional(),
  })
  .strict();

const createInvoiceSchema = z
  .object({
    projectId: z.string().trim().min(1),
    estimateId: z.string().trim().optional().nullable(),
    title: z.string().trim().min(1),
    notes: z.string().trim().optional().nullable(),
    amount: z.coerce.number().positive(),
    status: invoiceStatusSchema.optional(),
  })
  .strict();

export async function GET(request: NextRequest) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  try {
    const query = listInvoiceQuerySchema.parse({
      projectId: request.nextUrl.searchParams.get("projectId") ?? undefined,
      estimateId: request.nextUrl.searchParams.get("estimateId") ?? undefined,
      status: request.nextUrl.searchParams.get("status") ?? undefined,
    });

    const { skip, take, page, limit } = parsePagination(request);

    if (sessionResult.user.role === "LABOR") return jsonError("Forbidden", 403);
    const invoices = await prisma.invoice.findMany({
      where: {
        ...(sessionResult.user.role === "USER"
          ? {
              project: { clientUserId: sessionResult.user.id },
              NOT: { status: "DRAFT" as const },
            }
          : { project: { contractorId: sessionResult.user.id } }),
        ...(query.projectId ? { projectId: query.projectId } : {}),
        ...(query.estimateId ? { estimateId: query.estimateId } : {}),
        ...(query.status ? { status: query.status } : {}),
      },
      skip,
      take,
      orderBy: { createdAt: "desc" },
    });

    return jsonOk({ items: invoices, page, limit });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  const sessionResult = await requireSessionUser();
  if (!sessionResult.ok) return sessionResult.response;

  try {
    const body = createInvoiceSchema.parse(await request.json());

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

    if (body.estimateId) {
      const estimate = await prisma.estimate.findUnique({
        where: { id: body.estimateId },
        select: { id: true, projectId: true, status: true },
      });

      if (
        !estimate ||
        estimate.status !== "APPROVED" ||
        estimate.projectId !== body.projectId
      ) {
        throw new Error("Estimate is invalid for this project");
      }
    }

    const invoice = await prisma.invoice.create({
      data: {
        projectId: body.projectId,
        estimateId: body.estimateId ?? null,
        createdById: sessionResult.user.id,
        title: body.title,
        notes: body.notes ?? null,
        amount: body.amount,
        status: body.status,
      },
    });

    return jsonOk(invoice, 201);
  } catch (error) {
    return apiErrorResponse(error);
  }
}
