import { DailyForm } from "@/components/dashboard/daily-form";
import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";
import { assignedWork, dailyKey } from "@/lib/daily-server";
import { indiaDay, dailyPrefix } from "@/lib/daily";
export default async function LaborPage() {
  const { user } = await requireDashboardSession(["LABOR"]);
  const now = new Date(),
    day = indiaDay(now);
  const rows = await prisma.laborAssignment.findMany({
    where: assignedWork(user.id, now),
    select: {
      projectId: true,
      project: { select: { name: true } },
      workOrder: { select: { id: true, projectId: true, title: true } },
    },
    distinct: ["workOrderId"],
  });
  const jobs = rows.flatMap(({ projectId, project, workOrder: w }) =>
    w && w.projectId === projectId
      ? [{ id: w.id, name: project.name + " · " + w.title }]
      : [],
  );
  const key = (id: string) => dailyPrefix + dailyKey(user.id, id, day);
  const sent = await prisma.progressUpdate.findMany({
    where: { authorId: user.id, id: { in: jobs.map((j) => key(j.id)) } },
    select: { id: true, message: true },
  });
  return (
    <DailyForm
      jobs={jobs.map((j) => ({
        ...j,
        sent: sent.find((s) => s.id === key(j.id))?.message ?? "",
      }))}
      day={day}
    />
  );
}
