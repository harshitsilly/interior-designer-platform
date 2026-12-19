import { NextRequest } from "next/server";
import { z } from "zod";
import {
  apiErrorResponse,
  jsonError,
  jsonOk,
  requireSessionUser,
  parsePagination,
} from "@/app/api/_utils";
import { prisma } from "@/lib/prisma";
import { template, total, scope as quoteScope } from "@/lib/quote";
import { encodeQuote, readQuote, visibility } from "@/lib/quote-server";
export async function GET(req: NextRequest) {
  const s = await requireSessionUser();
  if (!s.ok) return s.response;
  if (s.user.role === "LABOR") return jsonError("Forbidden", 403);
  try {
    const { page, limit, take, skip } = parsePagination(req);
    const status = z
      .enum(["DRAFT", "SUBMITTED", "APPROVED", "REJECTED"])
      .nullable()
      .parse(req.nextUrl.searchParams.get("status"));
    const rows = await prisma.estimate.findMany({
      where: {
        AND: [
          visibility(s.user),
          {
            projectId: req.nextUrl.searchParams.get("projectId") || undefined,
            status: status ?? undefined,
          },
        ],
      },
      take,
      skip,
      orderBy: { updatedAt: "desc" },
    });
    return jsonOk({ items: rows.map(readQuote), page, limit });
  } catch (e) {
    return apiErrorResponse(e);
  }
}
const create = z
  .object({
    projectId: z.string().min(1),
    title: z.string().trim().min(1).max(120),
    furnished: quoteScope.optional(),
    bedrooms: z.union([z.literal(0), z.literal(2), z.literal(3), z.literal(4)]),
  })
  .strict();
export async function POST(req: Request) {
  const s = await requireSessionUser();
  if (!s.ok) return s.response;
  if (s.user.role !== "CONTRACTOR") return jsonError("Forbidden", 403);
  try {
    const b = create.parse(await req.json());
    const project = await prisma.project.findFirst({
      where: { id: b.projectId, contractorId: s.user.id },
      select: { id: true },
    });
    if (!project) return jsonError("Project unavailable", 404);
    const scope = b.furnished ?? template(b.bedrooms);
    if (total(scope)>999999999999) return jsonError("Estimate exceeds the amount limit",400);
    const row = await prisma.estimate.create({
      data: {
        title: b.title,
        projectId: b.projectId,
        createdById: s.user.id,
        status: "DRAFT",
        amount: (total(scope) / 100).toFixed(2),
        notes: encodeQuote({ scope, previous: null, version: 1, response: "" }),
      },
    });
    return jsonOk(readQuote(row), 201);
  } catch (e) {
    return apiErrorResponse(e);
  }
}
