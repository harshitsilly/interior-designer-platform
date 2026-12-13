import Link from "next/link";
import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeZone: "Asia/Kolkata",
});
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
});
const views = ["sites", "attendance", "requests", "invoices"];

export async function ContractorDashboardPage({
  view = "sites",
}: {
  view?: string;
}) {
  const session = await requireDashboardSession(["CONTRACTOR"]);
  const now = new Date();
  const day = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Kolkata",
  }).format(now);
  const selected = views.includes(view) ? view : "sites";
  const projects = await prisma.project.findMany({
    where: { contractorId: session.user.id },
    orderBy: [{ updatedAt: "desc" }, { id: "asc" }],
    select: {
      id: true,
      name: true,
      status: true,
      progressUpdates: {
        orderBy: { createdAt: "desc" },
        take: 1,
        select: { createdAt: true, percentComplete: true, workOrderId: true },
      },
      attendance: {
        where: {
          date: new Date(day + "T00:00:00Z"),
          status: { in: ["PRESENT", "HALF_DAY"] },
        },
        select: { laborUserId: true },
      },
      invoices: {
        where: { status: { in: ["ISSUED", "PARTIALLY_PAID", "OVERDUE"] } },
        select: { id: true, title: true, status: true, amount: true },
      },
      improvementRequests: {
        where: { status: { in: ["OPEN", "IN_REVIEW"] } },
        select: { id: true, title: true, status: true },
      },
      _count: {
        select: {
          workOrders: { where: { status: { in: ["OPEN", "IN_PROGRESS"] } } },
        },
      },
    },
  });
  const blockers = await prisma.progressUpdate.findMany({
    where: {
      project: { contractorId: session.user.id, status: "ACTIVE" },
      id: { startsWith: "issue-" },
      createdAt: { gte: new Date(day + "T00:00:00+05:30") },
    },
    select: {
      projectId: true,
      message: true,
      workOrder: { select: { title: true } },
    },
  });
  const sites = projects.filter((p) =>
    ["ACTIVE", "PLANNING", "ON_HOLD"].includes(p.status),
  );
  const active = sites.filter((p) => p.status === "ACTIVE");
  const stale = active.filter(
    (p) =>
      !p.progressUpdates.length ||
      now.getTime() - p.progressUpdates[0].createdAt.getTime() > 7 * 86400000,
  );
  const people = new Set(
    projects.flatMap((p) => p.attendance.map((a) => a.laborUserId)),
  );
  const invoices = projects.flatMap((p) => p.invoices);
  const requests = projects.flatMap((p) => p.improvementRequests);
  const overdue = invoices.filter((i) => i.status === "OVERDUE");
  const cards = [
    ["Active sites", active.length, stale.length + " need site notes"],
    ["Attendance", people.size, "Present or half day"],
    ["Change requests", requests.length, "Open or in review"],
    ["Open invoices", invoices.length, overdue.length + " overdue"],
  ];
  const projectUrl = (id: string) =>
    "/contractor/projects/" + encodeURIComponent(id);
  const rows: { title: string; detail: string; url: string; action: string }[] =
    [];
  for (const p of projects) {
    if (selected === "sites") {
      for (const b of blockers.filter((b) => b.projectId === p.id))
        rows.push({
          title: p.name,
          detail: [b.workOrder?.title, b.message].filter(Boolean).join(" · "),
          url: projectUrl(p.id),
          action: "Review blocker",
        });
      if (stale.includes(p))
        rows.push({
          title: p.name,
          detail: p.progressUpdates.length
            ? "No site note in seven days"
            : "First site note pending",
          url: projectUrl(p.id),
          action: "Review site",
        });
      for (const i of p.invoices.filter((i) => i.status === "OVERDUE"))
        rows.push({
          title: p.name,
          detail: i.title + " · Overdue",
          url: "/contractor/invoices",
          action: "View invoices",
        });
    }
    if (
      selected === "attendance" &&
      (p.status === "ACTIVE" || p.attendance.length)
    )
      rows.push({
        title: p.name,
        detail: p.attendance.length + " marked present or half day",
        url: "/contractor/attendance",
        action: "Attendance register",
      });
    if (selected === "requests" || selected === "sites")
      for (const r of p.improvementRequests)
        rows.push({
          title: p.name,
          detail: r.title + (r.status === "OPEN" ? " · Open" : " · In review"),
          url: "/contractor/improvement-requests",
          action: "Review requests",
        });
    if (selected === "invoices")
      for (const i of p.invoices)
        rows.push({
          title: p.name,
          detail:
            i.title +
            " · " +
            i.status.replaceAll("_", " ").toLowerCase() +
            " · Invoice total " +
            currency.format(Number(i.amount)),
          url: "/contractor/invoices",
          action: "View invoices",
        });
  }
  return (
    <div className="space-y-4">
      <section className="rounded-2xl bg-[#143e35] p-4 text-white sm:p-6">
        <p className="text-sm text-emerald-100">
          {dateFormat.format(now)} · Contractor & interior designer
        </p>
        <h1 className="my-4 text-3xl font-medium">Today at your sites</h1>
        <nav
          aria-label="Dashboard summaries"
          className="grid grid-cols-2 gap-2 lg:grid-cols-4"
        >
          {cards.map(([title, count, hint], i) => (
            <Link
              key={views[i]}
              href={"/contractor?view=" + views[i]}
              aria-current={selected === views[i] ? "page" : undefined}
              className="rounded-xl bg-white/10 p-3 hover:bg-white/20 aria-[current=page]:bg-[#fae9ca] aria-[current=page]:text-[#163d34]"
            >
              <span className="text-sm">{title}</span>
              <strong className="my-1 block text-3xl">{count}</strong>
              <span className="text-xs">{hint}</span>
            </Link>
          ))}
        </nav>
      </section>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="min-w-0 rounded-xl border p-4">
          <h2 className="text-xl font-semibold">
            {selected === "sites"
              ? "Needs attention"
              : cards[views.indexOf(selected)][0]}
          </h2>
          {selected === "invoices" && (
            <p className="text-sm">Totals include payments already made.</p>
          )}
          {!rows.length && (
            <p className="py-5 text-sm">
              {selected === "sites"
                ? "No overdue invoices, pending changes or site notes due."
                : "No matching records."}
            </p>
          )}
          {rows.map((r, i) => (
            <Link
              key={i}
              href={r.url}
              className="mt-3 block rounded-lg border p-3 break-words hover:border-emerald-600"
            >
              <strong>{r.title}</strong>
              <p className="my-1 text-sm">{r.detail}</p>
              <span className="text-sm underline">{r.action} →</span>
            </Link>
          ))}
        </section>
        <section className="min-w-0 rounded-xl border p-4">
          <div className="flex flex-wrap justify-between gap-2">
            <h2 className="text-xl font-semibold">Site progress</h2>
            <Link className="underline" href="/contractor/projects">
              Manage projects
            </Link>
          </div>
          {!sites.length && (
            <p className="py-4">
              Open Manage projects to create your first site.
            </p>
          )}
          {sites.map((p) => {
            const last = p.progressUpdates[0];
            const pct = last?.workOrderId ? null : last?.percentComplete;
            return (
              <Link
                key={p.id}
                href={projectUrl(p.id)}
                className="mt-3 block rounded-lg border p-3 break-words hover:border-emerald-600"
              >
                <strong>{p.name}</strong>
                <p className="text-sm capitalize">
                  {p.status.replaceAll("_", " ").toLowerCase()} ·{" "}
                  {p._count.workOrders} open work orders
                </p>
                <p className="text-sm">
                  {last
                    ? "Site note · " + dateFormat.format(last.createdAt)
                    : "No site note yet"}
                </p>
                {pct != null && (
                  <div className="flex items-center gap-2">
                    <progress
                      aria-label={p.name + " progress"}
                      className="h-2 min-w-0 flex-1 accent-emerald-700"
                      max={100}
                      value={pct}
                    />
                    {pct}%
                  </div>
                )}
              </Link>
            );
          })}
        </section>
      </div>
    </div>
  );
}
