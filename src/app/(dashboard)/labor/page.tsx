import { DailyForm } from "@/components/dashboard/daily-form";
import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";
import { assignedWork, dailyKey } from "@/lib/daily-server";
import { indiaDay, dailyPrefix } from "@/lib/daily";
import { workUnit } from "@/lib/worker-report";

export default async function LaborPage() {
  const { user } = await requireDashboardSession(["LABOR"]);
  const now = new Date(),
    day = indiaDay(now),
    date = new Date(day + "T00:00:00Z");
  const [rows, attendance] = await Promise.all([
    prisma.laborAssignment.findMany({
      where: assignedWork(user.id, now),
      select: {
        projectId: true,
        project: { select: { name: true } },
        workOrder: {
          select: {
            id: true,
            projectId: true,
            title: true,
            description: true,
            voiceMemoUrl: true,
          },
        },
      },
      distinct: ["workOrderId"],
    }),
    prisma.attendance.findMany({
      where: { laborUserId: user.id, date },
      select: {
        projectId: true,
        project: { select: { name: true } },
        checkInAt: true,
        checkOutAt: true,
      },
    }),
  ]);
  const jobs = rows.flatMap(({ projectId, project, workOrder }) =>
    workOrder?.projectId === projectId
      ? [
          {
            ...workOrder,
            projectName: project.name,
            unit: workUnit(workOrder.title),
          },
        ]
      : [],
  );
  const key = (id: string) => dailyPrefix + dailyKey(user.id, id, day);
  const sent = await prisma.progressUpdate.findMany({
    where: { authorId: user.id, id: { in: jobs.map((job) => key(job.id)) } },
    select: { id: true, message: true },
  });
  const projects = Array.from(
    new Map([
      ...jobs.map((job) => [job.projectId, job.projectName] as const),
      ...attendance
        .filter((row) => row.checkInAt)
        .map((row) => [row.projectId, row.project.name] as const),
    ]),
    ([id, name]) => ({ id, name }),
  );
  return (
    <DailyForm
      day={day}
      workerId={user.id}
      projects={projects}
      shifts={Object.fromEntries(
        attendance.map((row) => [
          row.projectId,
          {
            checkInAt: row.checkInAt?.toISOString() ?? null,
            checkOutAt: row.checkOutAt?.toISOString() ?? null,
          },
        ]),
      )}
      jobs={jobs.map((job) => ({
        ...job,
        sent: sent.find((row) => row.id === key(job.id))?.message ?? "",
      }))}
    />
  );
}
