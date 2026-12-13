import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { indiaDay } from "@/lib/daily";
import { assignedWork } from "@/lib/daily-server";
import {
  apiErrorResponse,
  jsonError,
  jsonOk,
  requireSessionUser,
} from "@/app/api/_utils";

const input = z
  .object({
    projectId: z.string().min(1),
    day: z.string(),
    action: z.enum(["in", "out"]),
  })
  .strict();
export async function POST(request: Request) {
  const session = await requireSessionUser();
  if (!session.ok) return session.response;
  if (session.user.role !== "LABOR") return jsonError("Forbidden", 403);
  try {
    const { projectId, day, action } = input.parse(await request.json());
    const now = new Date(),
      laborUserId = session.user.id;
    if (day !== indiaDay(now)) return jsonError("Refresh for the new day", 409);
    const date = new Date(day + "T00:00:00Z");
    const where = { projectId, laborUserId, date };
    const saved = await prisma.$transaction(async (tx) => {
      const existing = await tx.attendance.findUnique({
        where: { projectId_laborUserId_date: where },
      });
      if (action === "out") {
        if (!existing?.checkInAt) return null;
        await tx.attendance.updateMany({
          where: { ...where, checkOutAt: null },
          data: { checkOutAt: now },
        });
      } else {
        const assignment = await tx.laborAssignment.findFirst({
          where: {
            ...assignedWork(laborUserId, now),
            projectId,
            workOrder: { projectId, status: { in: ["OPEN", "IN_PROGRESS"] } },
          },
          select: { id: true },
        });
        if (!assignment) return null;
        if (!existing) {
          await tx.attendance.createMany({
            data: [
              {
                ...where,
                checkInAt: now,
                status: "PRESENT",
                markedById: laborUserId,
              },
            ],
            skipDuplicates: true,
          });
        }
        await tx.attendance.updateMany({
          where: {
            ...where,
            checkInAt: null,
            checkOutAt: null,
            status: { in: ["PRESENT", "HALF_DAY"] },
          },
          data: { checkInAt: now },
        });
      }
      const row = await tx.attendance.findUnique({
        where: { projectId_laborUserId_date: where },
        select: { checkInAt: true, checkOutAt: true },
      });
      return row?.checkInAt ? row : null;
    });
    return saved
      ? jsonOk(saved)
      : jsonError(
          "Attendance requires a current assignment or existing check-in",
          409,
        );
  } catch (error) {
    return apiErrorResponse(error);
  }
}
