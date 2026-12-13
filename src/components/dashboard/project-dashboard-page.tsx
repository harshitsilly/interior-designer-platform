import { TimelineRefresh } from "./timeline-refresh";
import Link from "next/link";
import { notFound } from "next/navigation";

import { StatusBadge } from "@/components/dashboard/status-badge";
import {
  PROJECT_SECTIONS,
  type ProjectSection,
} from "@/components/dashboard/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";

type Props = {
  projectId: string;
  canMutate: boolean;
  dashboardBasePath: "/contractor" | "/user";
  section: ProjectSection;
};

export async function ProjectDashboardPage({
  projectId,
  canMutate,
  dashboardBasePath,
  section,
}: Props) {
  const session = await requireDashboardSession([
    canMutate ? "CONTRACTOR" : "USER",
  ]);
  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      ...(canMutate
        ? { contractorId: session.user.id }
        : { clientUserId: session.user.id }),
    },
    select: { id: true, name: true, status: true },
  });
  if (!project) notFound();

  const base = `${dashboardBasePath}/projects/${encodeURIComponent(project.id)}`;
  const updates =
    section !== "work-orders"
      ? await prisma.progressUpdate.findMany({
          where: {
            projectId,
            ...(!canMutate ? { id: { startsWith: "daily-" } } : {}),
          },
          orderBy: [{ createdAt: "desc" }, { id: "desc" }],
          take: 30,
          select: { id: true, message: true, createdAt: true },
        })
      : [];
  const orders =
    canMutate && section === "work-orders"
      ? await prisma.workOrder.findMany({
          where: { projectId },
          orderBy: [{ createdAt: "desc" }, { id: "desc" }],
          take: 20,
          select: { id: true, title: true, status: true },
        })
      : [];
  const dateFormat = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeZone: "Asia/Kolkata",
  });

  return (
    <div className="space-y-4">
      {!canMutate && <TimelineRefresh />}
      <header className="space-y-3">
        <Link
          href={`${dashboardBasePath}/projects`}
          className="text-sm underline"
        >
          All projects
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold">{project.name}</h1>
          <StatusBadge status={project.status} />
        </div>
        {canMutate && (
          <nav aria-label="Project sections" className="flex flex-wrap gap-3">
            {PROJECT_SECTIONS.map(({ id, label }) => (
              <Link
                key={id}
                href={id === "project-dashboard" ? base : `${base}/${id}`}
                aria-current={id === section ? "page" : undefined}
                className={
                  id === section
                    ? "text-sm font-semibold underline"
                    : "text-sm hover:underline"
                }
              >
                {label}
              </Link>
            ))}
          </nav>
        )}
      </header>
      {section !== "work-orders" && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>
                {canMutate
                  ? "Site reports & internal notes"
                  : "Daily site updates"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {updates.length === 0 && (
                <p className="text-sm text-neutral-500">No reports yet.</p>
              )}
              {updates.map((update) => (
                <article key={update.id} className="rounded-md border p-3">
                  <time
                    dateTime={update.createdAt.toISOString()}
                    className="text-xs text-neutral-500"
                  >
                    {dateFormat.format(update.createdAt)}
                  </time>
                  <p className="mt-1 whitespace-pre-wrap break-words text-sm">
                    {update.message}
                  </p>
                </article>
              ))}
              {canMutate && (
                <Link
                  href="/contractor/progress-updates"
                  className="text-sm underline"
                >
                  Manage site updates
                </Link>
              )}
            </CardContent>
          </Card>
        </>
      )}
      {canMutate && section === "work-orders" && (
        <Card>
          <CardHeader>
            <CardTitle>Recent work orders</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {orders.length === 0 && (
              <p className="text-sm text-neutral-500">No work orders yet.</p>
            )}
            {orders.map((order) => (
              <div
                key={order.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-md border p-3"
              >
                <span>{order.title}</span>
                <StatusBadge status={order.status} />
              </div>
            ))}
            <Link href="/contractor/work-orders" className="text-sm underline">
              Manage work orders
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
