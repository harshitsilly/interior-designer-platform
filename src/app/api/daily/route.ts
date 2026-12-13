import {
  apiErrorResponse,
  jsonError,
  jsonOk,
  requireSessionUser,
  requireAnyRole,
} from "@/app/api/_utils";
import { daily, indiaDay, summary, dailyPrefix } from "@/lib/daily";
import { dailyKey, assignedWork } from "@/lib/daily-server";
import { prisma } from "@/lib/prisma";
export async function POST(req: Request) {
  const s = await requireSessionUser();
  if (!s.ok) return s.response;
  const denied = requireAnyRole(s.user, ["LABOR"]);
  if (denied) return denied;
  try {
    const r = daily.parse(await req.json()),
      now = new Date(),
      authorId = s.user.id;
    if (r.day !== indiaDay(now))
      return jsonError("Refresh for the new day", 409);
    const result = await prisma.$transaction(async (tx) => {
      const a = await tx.laborAssignment.findFirst({
        where: { ...assignedWork(authorId, now), workOrderId: r.order },
        select: { projectId: true, workOrder: { select: { projectId: true } } },
      });
      if (!a || a.projectId !== a.workOrder?.projectId) return null;
      const key = dailyKey(authorId, r.order, r.day);
      const save = (id: string, message: string) =>
        tx.progressUpdate.upsert({
          where: { id },
          create: {
            id,
            authorId,
            projectId: a.projectId,
            workOrderId: r.order,
            message,
            createdAt: now,
          },
          update: { message },
          select: { id: true },
        });
      const privateId = "issue-" + key;
      if (r.status === "Paused") await save(privateId, "Blocked · " + r.reason);
      else
        await tx.progressUpdate.deleteMany({
          where: { id: privateId, authorId },
        });
      return save(dailyPrefix + key, summary(r));
    });
    return result ? jsonOk(result) : jsonError("No active assignment", 403);
  } catch (e) {
    return apiErrorResponse(e);
  }
}
