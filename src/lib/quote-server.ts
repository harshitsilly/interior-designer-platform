import { createHash } from "node:crypto";
import type { Estimate } from "@prisma/client";
import { cost, total, scope, type Quote } from "./quote";
import { z } from "zod";
const marker = "INTERIOR_ESTIMATE_V1:";
const snapshot = z.object({
  scope,
  previous: z.string().nullable(),
  version: z.number().int().positive(),
  response: z.string(),
  actor: z.string().optional(),
  decidedAt: z.string().optional(),
});
export function encodeQuote(data: z.infer<typeof snapshot>) {
  return marker + JSON.stringify(snapshot.parse(data));
}
const imported = z.object({
  sectionName: z.string().trim().min(1),
  estimateFor: z.string().optional(),
  lineItems: z.array(z.object({
    item: z.string(),
    description: z.string().optional(),
    materialDetail: z.string().optional(),
    size: z.union([z.number(), z.string().trim().min(1)]),
    rate: z.union([z.number(), z.string().trim().min(1)]),
    amount: z.union([z.number(), z.string().trim().min(1)]),
    unit: z.string().optional(),
  })).min(1).max(500),
});
function importScope(notes: string, amount: number) {
  const start = notes.indexOf("{");
  if (start < 0 || !notes.includes('"lineItems"')) return;
  try {
    const data = imported.parse(JSON.parse(notes.slice(start)));
    const room = data.sectionName;
    const result = scope.parse({
      rooms: [room],
      change: "",
      terms: [data.estimateFor && "Prepared for " + data.estimateFor, notes.slice(0, start).trim()].filter(Boolean).join("\n"),
      lines: data.lineItems.map((item, i) => ({
        id: "import-" + (i+1), room, name: item.item,
        spec: [item.description, item.materialDetail && item.materialDetail.trim() !== "-" ? item.materialDetail : ""].filter(Boolean).join("\n"),
        unit: item.unit || "unit", qty: Number(item.size), rate: Number(item.rate),
      })),
    });
    if (total(result) === Math.round(amount * 100) &&
      result.lines.every((l,i) => cost(l) === Math.round(Number(data.lineItems[i].amount)*100))) return result;
  } catch {
    // Leave the stored amount intact for incomplete imports.
  }
}
export function readQuote(row: Estimate): Quote {
  const { id, title, status, projectId, updatedAt } = row;
  const base = {
    id,
    title,
    status,
    projectId,
    updatedAt: updatedAt.toISOString(),
  };
  if (row.notes?.startsWith(marker)) {
    const { scope, previous, version, response } = snapshot.parse(
      JSON.parse(row.notes.slice(marker.length)),
    );
    return { ...base, scope, previous, version, response };
  }
  return {
    ...base,
    version: 1,
    previous: null,
    response: "",
    scope: importScope(row.notes || "", Number(row.amount)) ?? {
      rooms: ["General"],
      terms: row.notes?.includes('"lineItems"') ? "Imported breakdown needs review. The saved total is shown." : row.notes || "",
      change: "",
      lines: [
        {
          id: "legacy",
          name: title,
          room: "General",
          spec: "",
          unit: "job",
          qty: 1,
          rate: Number(row.amount),
        },
      ],
    },
  };
}
export function successor(id: string) {
  return "rev-" + createHash("sha256").update(id).digest("hex");
}
export function visibility(user: { role: string; id: string }) {
  if (user.role === "CONTRACTOR") return { project: { contractorId: user.id } };
  if (user.role === "USER")
    return {
      project: { clientUserId: user.id },
      status: { not: "DRAFT" as const },
    };
  throw new Error("Forbidden");
}
