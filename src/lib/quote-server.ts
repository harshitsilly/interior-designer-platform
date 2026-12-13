import { createHash } from "node:crypto";
import type { Estimate } from "@prisma/client";
import { scope, type Quote } from "./quote";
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
    scope: {
      rooms: ["General"],
      terms: row.notes || "",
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
