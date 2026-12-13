import { z } from "zod";
import {
  apiErrorResponse,
  jsonError,
  jsonOk,
  requireSessionUser,
} from "@/app/api/_utils";
import { prisma } from "@/lib/prisma";
import { scope, total, cost } from "@/lib/quote";
import {
  encodeQuote,
  readQuote,
  successor,
  visibility,
} from "@/lib/quote-server";
const stamp = z.string().datetime();
const input = z.discriminatedUnion("action", [
  z
    .object({
      action: z.literal("save"),
      title: z.string().trim().min(1).max(120),
      scope,
      stamp,
    })
    .strict(),
  z.object({ action: z.literal("share"), stamp }).strict(),
  z.object({ action: z.literal("revise"), stamp }).strict(),
  z.object({ action: z.literal("approve"), stamp }).strict(),
  z
    .object({
      action: z.literal("changes"),
      reason: z.string().trim().min(1).max(1000),
      stamp,
    })
    .strict(),
  z.object({ action: z.literal("invoice"), stamp }).strict(),
]);
export async function PATCH(
  req: Request,
  ctx: { params: Promise<{ estimateId: string }> },
) {
  const s = await requireSessionUser();
  if (!s.ok) return s.response;
  const user = s.user;
  if (user.role === "LABOR") return jsonError("Forbidden", 403);
  try {
    const { estimateId: id } = await ctx.params,
      b = input.parse(await req.json());
    const decision = b.action === "changes" || b.action === "approve";
    if (decision !== (user.role === "USER")) return jsonError("Forbidden", 403);
    return await prisma.$transaction(
      async (tx) => {
        const row = await tx.estimate.findFirst({
          where: { id, ...visibility(user) },
          include: { project: { select: { clientUserId: true } } },
        });
        if (!row) return jsonError("Estimate unavailable", 404);
        const q = readQuote(row);
        const conflict = () =>
          jsonError(
            "This version has changed. Refresh before continuing.",
            409,
          );
        if (q.updatedAt !== b.stamp) return conflict();
        if (b.action === "invoice") {
          if (q.status !== "APPROVED") return conflict();
          const existing = await tx.invoice.findFirst({
            where: { estimateId: id, status: { not: "CANCELLED" } },
          });
          if (existing)
            return jsonError(
              "An invoice already exists for this version.",
              409,
            );
          await tx.invoice.create({
            data: {
              estimateId: id,
              projectId: q.projectId,
              createdById: user.id,
              title: q.title + " · V" + q.version,
              status: "DRAFT",
              amount: row.amount,
            },
          });
          return jsonOk(q);
        }
        if (b.action === "revise") {
          if (!["SUBMITTED", "REJECTED"].includes(q.status)) return conflict();
          const next = await tx.estimate.create({
            data: {
              id: successor(id),
              title: q.title,
              projectId: q.projectId,
              amount: row.amount,
              createdById: user.id,
              status: "DRAFT",
              notes: encodeQuote({
                scope: { ...q.scope, change: "" },
                version: q.version + 1,
                previous: id,
                response: "",
              }),
            },
          });
          return jsonOk(readQuote(next));
        }
        const data = {
          scope: q.scope,
          version: q.version,
          previous: q.previous,
          response: q.response,
        };
        if (decision) {
          if (q.status !== "SUBMITTED") return conflict();
          const newer = await tx.estimate.findUnique({
            where: { id: successor(id) },
          });
          if (newer && newer.status !== "DRAFT") return conflict();
          const notes = encodeQuote({
            ...data,
            response: b.action === "changes" ? b.reason : "Approved",
            actor: user.id,
            decidedAt: new Date().toISOString(),
          });
          return jsonOk(
            readQuote(
              await tx.estimate.update({
                where: { id, updatedAt: row.updatedAt, status: "SUBMITTED" },
                data: {
                  notes,
                  status: b.action === "approve" ? "APPROVED" : "REJECTED",
                },
              }),
            ),
          );
        }
        if (q.status !== "DRAFT") return conflict();
        const draft = b.action === "save" ? b.scope : q.scope;
        const cents = total(draft);
        if (cents > 999999999999)
          return jsonError("Estimate exceeds the amount limit", 400);
        if (b.action === "share") {
          if (!row.project.clientUserId)
            return jsonError(
              "Link a client to this project before sharing.",
              400,
            );
          if (!cents || draft.lines.some((x) => !cost(x)))
            return jsonError("Price every item before sharing.", 400);
          if (q.previous) {
            const parent = await tx.estimate.findFirst({
              where: { id: q.previous, projectId: q.projectId },
            });
            if (!parent || parent.status === "APPROVED")
              return jsonError(
                "The earlier version was approved. Create a separate estimate for extra work.",
                409,
              );
            if (!draft.change.trim())
              return jsonError("Explain the revision before sharing.", 400);
          }
        }
        return jsonOk(
          readQuote(
            await tx.estimate.update({
              where: { id, updatedAt: row.updatedAt, status: "DRAFT" },
              data: {
                title: b.action === "save" ? b.title : q.title,
                amount: (cents / 100).toFixed(2),
                status: b.action === "share" ? "SUBMITTED" : "DRAFT",
                notes: encodeQuote({ ...data, scope: draft }),
              },
            }),
          ),
        );
      },
      { isolationLevel: "Serializable" },
    );
  } catch (e) {
    return apiErrorResponse(e);
  }
}
