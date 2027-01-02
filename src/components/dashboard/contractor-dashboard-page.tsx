import { AskInterior, ProjectCards, SwitchFlat } from "./contractor-shell";
import { approvedWork } from "./approved-work";
import { canDesign } from "@/lib/plan-access";
import { Tomorrow } from "./tomorrow";
import { SiteCalendar } from "./site-calendar";
import { workspaceWorkers } from "@/app/api/_utils";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  UserRoundPlus, TriangleAlert, MessageSquareText, Clock3, ReceiptText,
  Wallet,
  CalendarDays,
  Camera,
  SwatchBook,
  Box,
  Ruler,
  Play,
  NotebookPen,
  MessageSquare,
  BookOpen,
  ArrowUpRight,
  Users,
  ClipboardList,
  FileText,
  ChevronRight,
} from "lucide-react";
import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";
import { indiaDay } from "@/lib/daily";
import { successor } from "@/lib/quote-server";
import { SiteAction } from "./site-actions";
import { QuotePage } from "./quote-page";
import { ProjectNavigation } from "./project-navigation";
const cash = (n: number) =>
  n.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  });
const date = (d: Date) =>
  d.toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
export async function ContractorDashboardPage({
  view = "",
  projectId,
  create = false,
  quote,
}: {
  quote?: string;
  view?: string;
  projectId?: string;
  create?: boolean;
}) {
  if (projectId && view === "estimates") {
    return (
      <QuotePage owner quote={quote} projectId={projectId} create={create} />
    );
  }
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  const design = await canDesign(user.id);
  const now = new Date(),
    day = indiaDay(now),
    today = new Date(day + "T00:00:00+05:30");
  const all = await prisma.project.findMany({
    where: { contractorId: user.id, id: projectId },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      name: true,
      description: true,
      clientUserId: true,
      clientUser: { select: { name: true } },
      status: true,
      estimates: {
        orderBy: { updatedAt: "desc" },
        select: { id: true, title: true, status: true, amount: true },
      },
      invoices: {
        where: { status: { in: ["OVERDUE", "ISSUED", "PARTIALLY_PAID"] } },
        select: { title: true, status: true, amount: true, id: true },
      },
      improvementRequests: {
        where: { status: { in: ["OPEN", "IN_REVIEW"] } },
        select: { id: true, title: true },
      },
      attendance: {
        where: { date: new Date(day + "T00:00:00Z") },
        select: {
          laborUserId: true,
          status: true,
          laborUser: { select: { name: true } },
        },
      },
      laborAssignments: {
        where: {
          status: { in: ["ASSIGNED", "IN_PROGRESS"] },
          AND: [
            {
              OR: [
                { startsOn: null },
                { startsOn: { lt: new Date(today.getTime() + 2 * 86400000) } },
              ],
            },
            { OR: [{ endsOn: null }, { endsOn: { gte: today } }] },
          ],
        },
        select: {
          laborUserId: true,
          startsOn: true,
          endsOn: true,
          workOrderId: true,
          laborUser: { select: { name: true } },
        },
      },
      workOrders: {
        where:
          view === "work-orders"
            ? {}
            : { status: { in: ["OPEN", "IN_PROGRESS"] } },
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          title: true,
          status: true,
          description: true,
          voiceMemoUrl: view === "work-orders",
          progressUpdates: {
            where: { id: { startsWith: "issue-review-" } },
            select: { id: true },
          },
        },
      },
      progressUpdates: {
        where: { NOT: { id: { startsWith: "issue-review-" } } },
        orderBy: { createdAt: "desc" },
        take: view === "progress-updates" ? 50 : 1,
        select: {
          message: true,
          createdAt: true,
          id: true,
          mediaUrl: true,
          percentComplete: true,
        },
      },
    },
  });
  if (projectId && !all.length) notFound();
  const one = projectId ? all[0] : null;
  const sites = all.map(({ id, name }) => ({ id, name }));
  const base = (id: string) => "/contractor/projects/" + encodeURIComponent(id);
  type Site = (typeof all)[number];
  const link = (p: Site, k = "") => base(p.id) + (k ? "/" + k : "");
  const live = all.filter((p) =>
    ["PLANNING", "ACTIVE", "ON_HOLD"].includes(p.status),
  );
  const onSiteNow = (a: Site["laborAssignments"][number]) =>
    !a.startsOn || a.startsOn <= now;
  const tomorrow = indiaDay(new Date(today.getTime() + 86400000));
  const orders = all.flatMap((p) =>
    p.workOrders.map((w) => ({
      p,
      w,
      team: p.laborAssignments.filter(
        (a) =>
          a.workOrderId === w.id &&
          (w.description.startsWith("[Planned " + tomorrow + "]")
            ? !a.endsOn || a.endsOn.getTime() >= today.getTime() + 86400000
            : onSiteNow(a)),
      ),
    })),
  );
  const open = orders.filter(({ w }) =>
    ["OPEN", "IN_PROGRESS"].includes(w.status),
  );
  const scheduled = open
    .map((x) => ({
      ...x,
      planned:
        x.w.description.match(/^\[Planned (\d{4}-\d{2}-\d{2})\]/)?.[1] || "",
    }))
    .filter((x) => x.planned)
    .sort((a, b) => a.planned.localeCompare(b.planned));
  const flags = open.filter((x) => x.w.progressUpdates.length);
  const free = open.filter(
    (x) => !x.team.length && !x.w.progressUpdates.length,
  );
  const duplicate = (p: Site, title: string) =>
    open.filter(
      (x) =>
        x.p.id === p.id &&
        x.w.title.trim().toLowerCase() === title.trim().toLowerCase(),
    ).length > 1;
  const matches = open.filter(
    (x, i) =>
      duplicate(x.p, x.w.title) &&
      open.findIndex(
        (y) =>
          y.p.id === x.p.id &&
          y.w.title.trim().toLowerCase() === x.w.title.trim().toLowerCase(),
      ) === i,
  );
  const waiting = all.flatMap((p) =>
    p.estimates
      .filter(
        (q) =>
          q.status === "SUBMITTED" &&
          !p.estimates.some(
            (v) => v.id === successor(q.id) && v.status !== "DRAFT",
          ),
      )
      .map((q) => ({ p, q })),
  );
  const here = new Set(
    all.flatMap((p) =>
      p.attendance
        .filter((a) => ["PRESENT", "HALF_DAY"].includes(a.status))
        .map((a) => a.laborUserId),
    ),
  );
  const workforce = new Set([
    ...here,
    ...all
      .filter((p) => p.status === "ACTIVE")
      .flatMap((p) =>
        p.laborAssignments.filter(onSiteNow).map((a) => a.laborUserId),
      ),
  ]);
  const people =
    view === "work-orders"
      ? await prisma.user.findMany({
          where: workspaceWorkers(user.id),
          select: { id: true, name: true },
          orderBy: { name: "asc" },
        })
      : [];
  const issueList =
    !one && !view
      ? await prisma.progressUpdate.findMany({
          where: {
            project: { contractorId: user.id },
            createdAt: { gte: today },
            id: { startsWith: "issue-" },
            NOT: { id: { startsWith: "issue-review-" } },
          },
          select: {
            workOrder: { select: { title: true } },
            project: { select: { name: true, id: true } },
            message: true,
          },
        })
      : [];
  const task = (title: string, detail: string, url: string, key: string) => {
    const Icon = title === "Assign labour" ? UserRoundPlus
      : title === "Review change request" ? MessageSquareText
      : title === "Overdue invoice" ? ReceiptText
      : title === "Site update due" ? Clock3 : TriangleAlert;
    return (
    <Link className="cs-task" key={key} href={url}>
      <i className={Icon === TriangleAlert || Icon === ReceiptText ? "in-flag" : "in-note"}>
        <Icon size={20} aria-hidden />
      </i>
      <span>
        <b>{title}</b>
        <small>{detail}</small>
      </span>
      <ChevronRight size={18} />
    </Link>
  );
  };
  const tasks = [
    ...issueList.map((x, i) =>
      task(
        x.message,
        x.project.name + " · " + (x.workOrder?.title || "Site"),
        link(x.project as Site, "work-orders"),
        "blocked" + i,
      ),
    ),
    ...flags.map(({ p, w }) =>
      task(
        "Flagged for review",
        p.name + " · " + w.title,
        link(p, "work-orders"),
        w.id,
      ),
    ),
    ...matches
      .filter(({ p }) => !flags.some((x) => x.p === p))
      .map(({ p, w }) =>
        task(
          "Check matching work orders",
          p.name + " · " + w.title,
          link(p, "work-orders"),
          "match" + w.id,
        ),
      ),
    ...all.flatMap((p) =>
      p.invoices
        .filter((i) => i.status === "OVERDUE")
        .map((i) =>
          task(
            "Overdue invoice",
            p.name + " · " + i.title,
            link(p, "payments"),
            i.id,
          ),
        ),
    ),
    ...all.flatMap((p) =>
      p.improvementRequests.map((r) =>
        task(
          "Review change request",
          p.name + " · " + r.title,
          "/contractor/improvement-requests",
          r.id,
        ),
      ),
    ),
    ...all
      .filter((p) => free.some((x) => x.p === p))
      .map((p) =>
        task(
          "Assign labour",
          p.name + " · " + free.filter((x) => x.p === p).length + " unassigned",
          link(p, "work-orders"),
          "assign" + p.id,
        ),
      ),
    ...live
      .filter(
        (p) =>
          p.status === "ACTIVE" &&
          (!p.progressUpdates.length ||
            p.progressUpdates[0].createdAt.getTime() <
              now.getTime() - 604800000),
      )
      .map((p) =>
        task("Site update due", p.name, link(p, "progress-updates"), p.id),
      ),
  ];
  const facts = (p: Site) =>
    [
      p.description?.match(/^Flat type: (.+?) BHK$/m)?.[1],
      p.description?.match(/^([0-9]+) sq ft$/m)?.[0],
    ]
      .map((v, i) =>
        v && i === 0 ? (v === "Other" ? "Other / villa" : v + " BHK") : v,
      )
      .filter(Boolean)
      .join(" · ");
  const cards = (list: Site[], filter = false) => (
    <ProjectCards
      filter={filter}
      items={list.map((p) => ({
        id: p.id,
        name: p.name,
        status: p.status,
        progress:
          p.progressUpdates[0]?.percentComplete == null
            ? null
            : Number(p.progressUpdates[0].percentComplete),
        detail: [
          facts(p),
          p.clientUser?.name,
          open.filter((o) => o.p === p).length + " open",
        ]
          .filter(Boolean)
          .join(" · "),
      }))}
    />
  );
  const strip = one && <ProjectNavigation project={one} view={view} />;
  const header = (title: string) => (
    <header>
      <h1>{title}</h1>
    </header>
  );
  if (view === "projects")
    return (
      <div className="cs-page in-projects">
        <header>
          <h1>Projects</h1>
          <SiteAction kind="New project" inspect={design} auto={create} />
        </header>
        <div className="iw-buttons">
          <Link href="/contractor/studio">Design Studio</Link>
          <Link href="/contractor/team">Team &amp; invites</Link>
          <Link href="/contractor/diaries">Site diaries</Link>
          <Link href="/contractor/improvement-requests">Client requests</Link>
        </div>
        {cards(all, true)}
      </div>
    );
  if (view === "work-orders")
    return (
      <div className="cs-page">
        {strip}
        <header>
          <h2>Work orders</h2>
          <SiteAction
            kind="New work order"
            sites={sites}
            site={one?.id}
            siteName={one?.name}
            auto={create}
          />
        </header>
        {one && design && <SiteCalendar key={one.id} id={one.id} />}
        {!orders.length && <p>No work orders yet.</p>}
        {orders.map(({ p, w, team }) => (
          <article key={w.id}>
            <header>
              <Link href={base(p.id)}>
                {p.name} · WO-{w.id.slice(-6)}
              </Link>
              <span>{w.status.replace("_", " ")}</span>
            </header>
            <h2>{w.title}</h2>
            <p>{w.description}</p>
            <p>
              {team.map((a) => a.laborUser.name).join(", ") || "Unassigned"}
            </p>
            {w.voiceMemoUrl && (
              <audio controls preload="none" src={w.voiceMemoUrl} />
            )}
            {["OPEN", "IN_PROGRESS"].includes(w.status) && (
              <>
                {p.status !== "ACTIVE" && (
                  <p>Daily reporting starts when the site is active.</p>
                )}
                {duplicate(p, w.title) && (
                  <p className="cs-alert">
                    Another open order has this title. Check scope and order
                    number.
                  </p>
                )}
                <div className="cs-row">
                  {!w.progressUpdates.length && (
                    <SiteAction
                      kind="Assign labour"
                      site={p.id} siteName={p.name}
                      order={w.id}
                      people={people.filter(
                        (t) => !team.some((a) => a.laborUserId === t.id),
                      )}
                    />
                  )}
                  <SiteAction
                    kind="Flag duplicate"
                    site={p.id} siteName={p.name}
                    order={w.id}
                    flagged={!!w.progressUpdates.length}
                  />
                </div>
              </>
            )}
          </article>
        ))}
        <Link href="/contractor/work-orders/manage">
          Manage all work orders, status & attachments →
        </Link>
      </div>
    );
  if (view === "team" || view === "attendance")
    return (
      <div className="cs-page">
        {strip}
        {header("Team & attendance")}
        <p>
          {date(now)} · {here.size} present or half day
        </p>
        {all.map((p) => (
          <article key={p.id}>
            <h2>{p.name}</h2>
            {!p.laborAssignments.some(onSiteNow) && !p.attendance.length && (
              <p>No current assignments.</p>
            )}
            {Array.from(
              new Map(
                [...p.laborAssignments.filter(onSiteNow), ...p.attendance].map(
                  (a) => [a.laborUserId, a.laborUser.name],
                ),
              ).entries(),
            ).map(([id, name]) => {
              const mark = p.attendance.find((a) => a.laborUserId === id);
              return (
                <header key={id}>
                  <b>{name}</b>
                  {mark ? (
                    <span>{mark.status.replace("_", " ")}</span>
                  ) : p.status === "ACTIVE" ? (
                    <SiteAction
                      kind="Check in"
                      site={p.id} siteName={p.name}
                      people={[{ id, name }]}
                    />
                  ) : (
                    <p>Site inactive</p>
                  )}
                </header>
              );
            })}
            <Link href={link(p, "work-orders")}>Review assignments →</Link>
          </article>
        ))}
        <Link href="/contractor/attendance/register">
          Full attendance register →
        </Link>
      </div>
    );
  if (one && view === "progress-updates")
    return (
      <div className="cs-page">
        {strip}
        <article>
          <h2>Site updates</h2>
          {!one.progressUpdates.length && (
            <p>No updates yet. Labour reports appear here automatically.</p>
          )}
          {one.progressUpdates.map((x) => (
            <div className="cs-task" key={x.id}>
              <div>
                <small>
                  {date(x.createdAt)} ·{" "}
                  {x.id.startsWith("daily-") ? "Client timeline" : "Internal"}
                </small>
                {x.message}
                {x.percentComplete != null && (
                  <small>{x.percentComplete}% complete</small>
                )}
                {x.mediaUrl &&
                  /^(https:\/\/|\/api\/worker-media\/)/.test(x.mediaUrl) && (
                    <a
                      className="cs-btn"
                      target="_blank"
                      rel="noreferrer"
                      href={x.mediaUrl}
                    >
                      Open attachment ↗
                    </a>
                  )}
              </div>
            </div>
          ))}
          <Link href="/contractor/progress-updates">All site updates →</Link>
        </article>
      </div>
    );
  if (one && view === "payments")
    return (
      <div className="cs-page">
        {strip}
        <article>
          <Link
            className="cs-btn"
            href={"/contractor/money?projectId=" + encodeURIComponent(one.id)}
          >
            Expenses, receipts &amp; profit →
          </Link>
          <h2>Open invoices</h2>
          {!one.invoices.length && <p>No outstanding invoices.</p>}
          {one.invoices.map((i) => (
            <div key={i.id} className="cs-task">
              <span>
                {i.title}
                <small>{i.status} · Invoice total</small>
              </span>
              {cash(Number(i.amount))}
            </div>
          ))}
          <Link href="/contractor/invoices">Manage invoices →</Link>
        </article>
      </div>
    );
  if (one && view) notFound();
  const plan = (
    <Tomorrow key={one?.id ?? 'all'} project={one ? {id:one.id,name:one.name,status:one.status} : undefined} />
  );
  const planner = design ? (
    plan
  ) : (
    <SiteAction
      kind="New work order"
      sites={sites}
      site={one?.id}
      plannedDay={tomorrow}
    />
  );
  if (one) {
    const pid = encodeURIComponent(one.id),
      money = "/contractor/money?projectId=" + pid;
    const [sum] = await prisma.$queryRaw<
      { cost: string; received: string }[]
    >`SELECT
      COALESCE(SUM(amount) FILTER (WHERE category <> 'Client receipt'),0)::text AS cost,
      COALESCE(SUM(amount) FILTER (WHERE category = 'Client receipt'),0)::text AS received
      FROM interior_ops.ledger WHERE owner_id=${user.id} AND project_id=${one.id} AND voided_at IS NULL`;
    const value = approvedWork(one.estimates).value,
      costs = Math.round(Number(sum?.cost || 0) * 100);
    const last = one.progressUpdates[0],
      progress = last?.percentComplete;
    const studio = link(one, "floor-plan"),
      invite = "/contractor/team?projectId=" + pid;
    const row = (
      Icon: typeof Users,
      url: string,
      title: string,
      detail: string,
    ) => (
      <Link className="iw-row" href={url}>
        <Icon size={21} />
        <span>
          <b>{title}</b>
          <small>{detail}</small>
        </span>
        <ChevronRight size={17} />
      </Link>
    );
    const mainJob =
      scheduled.find((s) => s.planned === day)?.w.title ||
      open.find((x) => x.w.status === "IN_PROGRESS")?.w.title ||
      open[0]?.w.title;
    const theme = one.id
      .split("")
      .reduce((n, c) => (31 * n + c.charCodeAt(0)) % 4, 0);
    return (
      <div className="iw-page in-flat">
        <div className="iw-trail">
          <Link href="/contractor/projects">← Projects</Link>
          <SwitchFlat />
        </div>
        <div className="iw-line">
          <div>
            <h1>{one.name}</h1>
            <p>
              {[facts(one), one.clientUser?.name].filter(Boolean).join(" · ")}
            </p>
          </div>
          <div className="in-project-actions" data-stage={one.status}>
          {planner}
          <Link className="iw-pill" href={invite + "&role=client"}>
            {one.clientUserId ? "Client access" : "Invite client"}
            <ArrowUpRight size={16} />
          </Link>
          </div>
        </div>
        <section className="iw-feature">
          <div className={"iw-photo iw-img" + theme}>
            {design && (
              <Link href={studio + "?walk=1"} target="_blank" rel="noopener">
                <Play size={16} />
                Walkthrough
              </Link>
            )}
          </div>
          <div className="iw-info">
            <div className="iw-line">
              <span className="iw-tag" data-status={one.status}>
                {one.status.replaceAll("_", " ").toLowerCase()}
              </span>
              {progress != null && <small>Last reported · {progress}%</small>}
            </div>
            {progress != null && (
              <progress
                aria-label="Last reported progress"
                value={Number(progress)}
                max={100}
              />
            )}
            <h2>
              {mainJob ||
                (one.status === "PLANNING"
                  ? "Plan your site visit"
                  : "Project overview")}
            </h2>
            <p>
              {last
                ? "Last site update · " + date(last.createdAt)
                : "No worker updates yet"}
            </p>
            <div className="iw-buttons">
              {design ? (
                <>
                  <Link href={studio} target="_blank" rel="noopener">
                    <Ruler />
                    2D planner
                  </Link>
                  <Link href={studio + "?3d=1"} target="_blank" rel="noopener">
                    <Box />
                    3D view
                  </Link>
                  <Link
                    href={studio + "?materials=1"}
                    target="_blank"
                    rel="noopener"
                  >
                    <SwatchBook />
                    Materials
                  </Link>
                  <a href={"/survey-demo.html?project=" + pid}>
                    <Camera />
                    {one.status === "PLANNING" ? "Review survey" : "Inspection"}
                  </a>
                </>
              ) : (
                <Link href="/contractor/subscription?feature=design">
                  Explore Design Studio
                </Link>
              )}
            </div>
          </div>
        </section>
        <div className="iw-grid">
          <section className="iw-panel" id="schedule">
            <div className="iw-line">
              <h2>Site work</h2>
            </div>
            {["PLANNING", "ON_HOLD"].includes(one.status) && (
              <div className="iw-line">
                <p>Check the survey and schedule before activating this site.</p>
                <SiteAction kind="Mark active" siteName={one.name} site={one.id} />
              </div>
            )}
            {row(
              CalendarDays,
              link(one, "work-orders"),
              design ? "Work orders & calendar" : "Work orders",
              open.length + " open · " + free.length + " unassigned",
            )}
            {row(
              Users,
              link(one, "team"),
              "Team & attendance",
              here.size + " checked in",
            )}
            {row(
              BookOpen,
              link(one, "progress-updates"),
              "Worker updates",
              last?.message.slice(0, 105) || "Daily progress reports",
            )}
            {row(
              NotebookPen,
              link(one, "diary"),
              "Site diary & bills",
              "Notes, photos and scans",
            )}
            {row(
              MessageSquare,
              "/contractor/improvement-requests?projectId=" + pid,
              "Client requests",
              one.improvementRequests.length + " open for this flat",
            )}
            {row(
              Users,
              invite,
              "Members & invitations",
              "Manage project access",
            )}
          </section>
          <section className="iw-panel">
            <div className="iw-line">
              <h2>Project money</h2>
              <Link href={money}>Details →</Link>
            </div>
            <Link href={money} className="iw-profit">
              <div>
                <strong>{value ? cash((value - costs) / 100) : "—"}</strong>
                <small>
                  {value ? "Approved work less costs" : "Awaiting approval"}
                </small>
              </div>
              <div>
                <strong>
                  {value
                    ? (((value - costs) * 100) / value).toFixed(1) + "%"
                    : "—"}
                </strong>
                <small>Margin to date</small>
              </div>
            </Link>
            {[
              ["Approved work", value / 100],
              ["Expenses", costs / 100],
              ["Client receipts", Number(sum?.received || 0)],
            ].map(([k, v]) => (
              <div className="iw-pair" key={k}>
                {k}
                <b>{cash(Number(v))}</b>
              </div>
            ))}
            {row(
              FileText,
              link(one, "estimates"),
              "Estimates & revisions",
              waiting.length + " awaiting approval",
            )}
            {row(
              Wallet,
              link(one, "payments"),
              "Invoices & payments",
              one.invoices.length + " open invoices",
            )}
            <div className="iw-buttons">
              <Link href={money + "#add-entry"}>Add expense</Link>
              <Link href={money + "&entry=receipt#add-entry"}>
                Record receipt
              </Link>
            </div>
          </section>
        </div>
        {one.description && (
          <details className="iw-panel">
            <summary>Site details</summary>
            <p style={{ whiteSpace: "pre-line" }}>{one.description}</p>
          </details>
        )}
      </div>
    );
  }
  const pending = waiting.reduce((s, x) => s + Number(x.q.amount), 0);
  const todayJobs = scheduled.filter((x) => x.planned === day),
    future = scheduled.filter((x) => x.planned > day),
    past = scheduled.filter((x) => x.planned < day);
  const undated = open.filter(
    (x) =>
      !x.w.description.match(/^\[Planned \d{4}-\d{2}-\d{2}\]/) &&
      x.w.status === "IN_PROGRESS",
  );
  const entries = [
    ...todayJobs,
    ...undated.map((x) => ({ ...x, planned: "" })),
    ...future,
  ];
  const workRow = ({ p, w, planned, team }: (typeof scheduled)[number]) => (
    <Link key={w.id} className="iw-job" href={link(p, "work-orders")}>
      <b className="in-when">
        {!planned
          ? "Ongoing"
          : planned === day
            ? "Today"
            : planned === tomorrow
              ? "Tomorrow"
              : date(new Date(planned + "T00:00:00+05:30"))}
      </b>
      <span>
        <strong>{w.title}</strong>
        <small>
          {p.name} · {team.length ? team.length + " assigned" : "Unassigned"}
        </small>
      </span>
      <ChevronRight size={16} />
    </Link>
  );
  const hour = Number(
    now.toLocaleString("en-GB", {
      hour: "2-digit",
      hourCycle: "h23",
      timeZone: "Asia/Kolkata",
    }),
  );
  const first = user.name?.trim().split(/\s+/)[0];
  const tiles = [
    ["work-orders", ClipboardList, open.length, "Open work orders"],
    ["attendance", Users, here.size + " / " + workforce.size, "Attendance"],
    ["estimates", FileText, waiting.length, "Estimates pending"],
    [
      "invoices",
      Wallet,
      all.reduce((n, p) => n + p.invoices.length, 0),
      "Open invoices",
    ],
  ] as const;
  return (
    <div className="iw-page in-today">
      <section className="iw-welcome">
        <b>
          <CalendarDays size={16} />
          {now.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "Asia/Kolkata",
          })}
        </b>
        <h1>
          Good {hour < 12 ? "morning" : hour < 17 ? "afternoon" : "evening"}
          {first ? ", " + first : ""}
        </h1>
        <p>
          {live.length ? (
            <>{tasks.length + past.length || "No"} {tasks.length + past.length === 1 ? "item" : "items"} to review across{" "}
            {live.length} {live.length === 1 ? "project" : "projects"}</>
          ) : "Add your first flat to start planning."}
        </p>
        <AskInterior />
      </section>
      <div className="iw-metrics">
        {tiles.map(([href, Icon, n, label]) => (
          <Link key={href} href={"/contractor/" + href}>
            <Icon />
            <span>
              <strong>{n}</strong>
              <small>{label}</small>
            </span>
          </Link>
        ))}
      </div>
      <div className="iw-grid">
        <section className="iw-panel" id="attention">
          <div className="iw-line">
            <h2>
              Needs attention{" "}
              <span className="iw-count">{tasks.length + past.length}</span>
            </h2>
          </div>
          {!tasks.length && !past.length && (
            <p>
              {live.length
                ? "No urgent actions right now."
                : "Start with a society and flat number."}
            </p>
          )}
          {tasks.slice(0, 3)}
          {tasks.length > 3 && (
            <details>
              <summary>{tasks.length - 3} more actions</summary>
              {tasks.slice(3)}
            </details>
          )}
          {past.length > 0 && (
            <details>
              <summary>{past.length} overdue work orders</summary>
              {past.map(workRow)}
            </details>
          )}
          {waiting.length > 0 && (
            <details>
              <summary>{cash(pending)} awaiting client approval</summary>
              {waiting.map(({ p, q }) =>
                task(
                  p.name,
                  q.title +
                    " · " +
                    cash(Number(q.amount)) +
                    (!p.clientUserId ? " · Invite client" : ""),
                  !p.clientUserId
                    ? "/contractor/team?role=client&projectId=" +
                        encodeURIComponent(p.id)
                    : link(p, "estimates") +
                        "?quote=" +
                        encodeURIComponent(q.id),
                  q.id,
                ),
              )}
            </details>
          )}
          {!live.length && <SiteAction kind="New project" inspect={design} />}
        </section>
        <section className="iw-panel" id="schedule">
          <div className="iw-line">
            <h2>Site schedule</h2>
            {planner}
          </div>
          {entries.length ? (
            entries.slice(0, 3).map(workRow)
          ) : (
            <p>No upcoming work scheduled.</p>
          )}
          {entries.length > 3 && (
            <details>
              <summary>{entries.length - 3} more jobs</summary>
              {entries.slice(3).map(workRow)}
            </details>
          )}
          <Link className="iw-more" href="/contractor/work-orders">
            All work orders →
          </Link>
        </section>
      </div>
      <div className="iw-line">
        <h2>
          Current projects <span className="iw-count">{live.length}</span>
        </h2>
        <Link href="/contractor/projects">View all →</Link>
      </div>
      {cards(live.slice(0, 6))}
    </div>
  );
}
