import Link from "next/link";

import { StatusBadge } from "@/components/dashboard/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeZone: "Asia/Kolkata",
});

export async function ContractorDashboardPage() {
  const session = await requireDashboardSession(["CONTRACTOR"]);
  const projects = await prisma.project.findMany({
    where: { contractorId: session.user.id, status: { in: ["ACTIVE", "PLANNING", "ON_HOLD"] } },
    orderBy: [{ updatedAt: "desc" }, { id: "asc" }],
    select: {
      id: true,
      name: true,
      status: true,
      progressUpdates: {
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        take: 1,
        select: { createdAt: true },
      },
      _count: { select: { workOrders: { where: { status: { in: ["OPEN", "IN_PROGRESS"] } } } } },
    },
  });

  const staleBefore = Date.now() - 7 * 24 * 60 * 60 * 1000;
  return (
    <Card>
      <CardHeader><CardTitle>Sites to review</CardTitle></CardHeader>
      <CardContent className="grid gap-3 sm:grid-cols-2">
        {projects.length === 0 && (
          <p className="text-sm text-neutral-500">Active and planned projects will appear here.</p>
        )}
        {projects.map((project) => {
          const lastUpdate = project.progressUpdates[0]?.createdAt;
          const needsUpdate = project.status === "ACTIVE" &&
            (!lastUpdate || lastUpdate.getTime() < staleBefore);
          return (
            <Link
              key={project.id}
              href={`/contractor/projects/${encodeURIComponent(project.id)}`}
              className="space-y-2 rounded-lg border p-4 hover:bg-neutral-50 focus-visible:outline focus-visible:outline-2 dark:hover:bg-neutral-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium">{project.name}</span>
                <StatusBadge status={project.status} />
              </div>
              <p className="text-sm text-neutral-500">
                {lastUpdate ? `Last update ${dateFormat.format(lastUpdate)}` : "No site update yet"}
              </p>
              <p className="text-sm">{project._count.workOrders} open work orders</p>
              {needsUpdate && <p className="text-sm font-medium text-amber-700 dark:text-amber-300">Site update due</p>}
            </Link>
          );
        })}
      </CardContent>
    </Card>
  );
}
