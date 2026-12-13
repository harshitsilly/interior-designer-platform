import { createHash } from "node:crypto";
import { indiaDay } from "./daily";
import type { Prisma } from "@prisma/client";
export function assignedWork(
  id: string,
  now: Date,
): Prisma.LaborAssignmentWhereInput {
  const start = new Date(indiaDay(now) + "T00:00:00+05:30");
  return {
    laborUserId: id,
    status: { in: ["ASSIGNED", "IN_PROGRESS"] },
    project: { status: "ACTIVE" },
    workOrder: { status: { in: ["OPEN", "IN_PROGRESS"] } },
    AND: [
      { OR: [{ startsOn: null }, { startsOn: { lte: now } }] },
      { OR: [{ endsOn: null }, { endsOn: { gte: start } }] },
    ],
  };
}
export function dailyKey(worker: string, order: string, day: string) {
  return createHash("sha256")
    .update(JSON.stringify([worker, order, day]))
    .digest("hex");
}
