import {
  requireSessionUser,
  jsonError,
  jsonOk,
  apiErrorResponse,
} from "@/app/api/_utils";
import { prisma } from "@/lib/prisma";
import { indiaDay, dailyPrefix } from "@/lib/daily";
import { assignedWork, dailyKey } from "@/lib/daily-server";
import {
  photoLimit,
  photoTypes,
  voiceLimit,
  voiceTypes,
  workerReport,
  workUnit,
  reportSummary,
} from "@/lib/worker-report";
import { storeWorkerMedia } from "@/lib/worker-media";

export async function POST(request: Request) {
  const session = await requireSessionUser();
  if (!session.ok) return session.response;
  if (session.user.role !== "LABOR") return jsonError("Forbidden", 403);
  try {
    const data = await request.formData();
    const report = workerReport.parse(JSON.parse(String(data.get("report"))));
    const authorId = session.user.id,
      now = new Date();
    if (report.day !== indiaDay(now))
      return jsonError("Refresh for the new day", 409);
    const photo = data.get("photo"),
      voice = data.get("voice");
    const allowed = (
      value: FormDataEntryValue | null,
      types: readonly string[],
      limit: number,
    ) =>
      !value ||
      (value instanceof File &&
        types.includes(value.type) &&
        value.size > 0 &&
        value.size <= limit);
    if (
      !allowed(photo, photoTypes, photoLimit) ||
      !allowed(voice, voiceTypes, voiceLimit)
    )
      return jsonError("Unsupported attachment type or size", 400);
    const assignment = await prisma.laborAssignment.findFirst({
      where: { ...assignedWork(authorId, now), workOrderId: report.order },
      select: {
        projectId: true,
        workOrder: { select: { projectId: true, title: true } },
      },
    });
    if (
      !assignment?.workOrder ||
      assignment.projectId !== assignment.workOrder.projectId
    )
      return jsonError("No active assignment", 403);
    const { projectId, workOrder } = assignment;
    const unit = workUnit(workOrder.title);
    if (
      report.quantity !== null &&
      (!unit ||
        ((unit === "count" || unit === "doors") &&
          !Number.isInteger(report.quantity)))
    )
      return jsonError("Enter a quantity in the assigned unit", 400);
    const shift = {
      projectId,
      laborUserId: authorId,
      date: new Date(report.day + "T00:00:00Z"),
      checkInAt: { not: null },
      checkOutAt: null,
    };
    if (
      !(await prisma.attendance.findFirst({
        where: shift,
        select: { id: true },
      }))
    )
      return jsonError("Check in before reporting", 409);
    const key = dailyKey(authorId, report.order, report.day);
    const photoUrl =
      photo instanceof File
        ? await storeWorkerMedia(key, "photo", photo)
        : null;
    const voiceUrl =
      voice instanceof File
        ? await storeWorkerMedia(key, "voice", voice)
        : null;
    const message = reportSummary(workOrder.title, unit, report);
    const saved = await prisma.$transaction(
      async (tx) => {
        if (
          !(await tx.attendance.findFirst({
            where: shift,
            select: { id: true },
          }))
        )
          return null;
        if (
          !(await tx.laborAssignment.findFirst({
            where: {
              ...assignedWork(authorId, new Date()),
              projectId,
              workOrderId: report.order,
            },
          }))
        )
          return null;
        const save = (
          id: string,
          message: string,
          mediaUrl: string | null = null,
        ) =>
          tx.progressUpdate.upsert({
            where: { id },
            create: {
              id,
              projectId,
              workOrderId: report.order,
              authorId,
              message,
              mediaUrl,
              createdAt: now,
            },
            update: { message, mediaUrl },
          });
        const privateId = "issue-" + key;
        if (report.status === "Paused")
          await save(privateId, "Blocked · " + report.reason);
        else
          await tx.progressUpdate.deleteMany({
            where: { id: privateId, authorId },
          });
        if (photoUrl)
          await save(
            "issue-media-" + key + "-photo",
            "Worker site photo",
            photoUrl,
          );
        if (voiceUrl)
          await save(
            "issue-media-" + key + "-voice",
            "Worker voice note",
            voiceUrl,
          );
        await save(dailyPrefix + key, message);
        return { message };
      },
      { isolationLevel: "Serializable" },
    );
    return saved
      ? jsonOk(saved)
      : jsonError("Assignment or attendance changed", 409);
  } catch (error) {
    return apiErrorResponse(error);
  }
}
