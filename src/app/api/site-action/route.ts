import {
  requireSessionUser,
  jsonOk,
  jsonError,
  apiErrorResponse,
  workspaceWorkers,
} from "@/app/api/_utils";
import { prisma } from "@/lib/prisma";
import { indiaDay } from "@/lib/daily";
import { z } from "zod";
const input = z
  .object({
    kind: z.enum(["Assign labour", "Flag duplicate", "Check in"]),
    projectId: z.string().min(1),
    order: z.string().optional(),
    worker: z.string(),
    flagged: z.boolean(),
  })
  .strict();
export async function POST(req: Request) {
  const session = await requireSessionUser();
  if (!session.ok) return session.response;
  const { id: owner, role } = session.user;
  if (role !== "CONTRACTOR") return jsonError("Forbidden", 403);
  try {
    const { kind, projectId, order, worker, flagged } = input.parse(
      await req.json(),
    );
    return await prisma.$transaction(
      async (tx) => {
        const p = await tx.project.findFirst({
          where: { id: projectId, contractorId: owner },
          select: { status: true },
        });
        if (!p) return jsonError("Project unavailable", 404);
        const now = new Date(),
          day = indiaDay(now);
        if (kind === "Check in") {
          const assignment = await tx.laborAssignment.findFirst({
            where: {
              projectId,
              laborUserId: worker,
              status: { in: ["ASSIGNED", "IN_PROGRESS"] },
              AND: [
                { OR: [{ startsOn: null }, { startsOn: { lte: now } }] },
                {
                  OR: [
                    { endsOn: null },
                    { endsOn: { gte: new Date(day + "T00:00:00+05:30") } },
                  ],
                },
              ],
            },
          });
          if (!assignment || p.status !== "ACTIVE")
            return jsonError(
              "Requires a current assignment on an active site",
              409,
            );
          await tx.attendance.create({
            data: {
              projectId,
              laborUserId: worker,
              markedById: owner,
              date: new Date(day + "T00:00:00Z"),
              status: "PRESENT",
              checkInAt: now,
            },
          });
          return jsonOk(true);
        }
        if (!order) return jsonError("Choose a work order", 400);
        const task = await tx.workOrder.findFirst({
          where: {
            id: order,
            projectId,
            status: { in: ["OPEN", "IN_PROGRESS"] },
          },
        });
        if (!task) return jsonError("Work order unavailable", 404);
        const id = "issue-review-" + order;
        if (kind === "Flag duplicate") {
          if (flagged)
            await tx.progressUpdate.deleteMany({
              where: { id, projectId, workOrderId: order },
            });
          else
            await tx.progressUpdate.create({
              data: {
                id,
                projectId,
                workOrderId: order,
                authorId: owner,
                message: "Possible duplicate · " + task.title,
              },
            });
          return jsonOk(true);
        }
        if (
          !(await tx.user.findFirst({ where: { id: worker, ...workspaceWorkers(owner) } }))
        )
          return jsonError("Select a worker", 400);
        if (
          await tx.laborAssignment.findFirst({
            where: {
              workOrderId: order,
              laborUserId: worker,
              status: { in: ["ASSIGNED", "IN_PROGRESS"] },
            },
          })
        )
          return jsonError("Already assigned", 409);
        await tx.laborAssignment.create({
          data: {
            projectId,
            workOrderId: order,
            assignedById: owner,
            laborUserId: worker,
          },
        });
        return jsonOk(true);
      },
      { isolationLevel: "Serializable" },
    );
  } catch (e) {
    return apiErrorResponse(e);
  }
}
