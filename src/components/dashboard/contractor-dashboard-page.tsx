import {canDesign} from "@/lib/plan-access";
import {Tomorrow} from "./tomorrow";
import {SiteCalendar} from "./site-calendar";
import { workspaceWorkers } from "@/app/api/_utils";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FolderOpen,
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
    return <QuotePage owner quote={quote} projectId={projectId} create={create} />;
  }
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  const design=await canDesign(user.id);
  const now = new Date(),
    day = indiaDay(now),
    today = new Date(day + "T00:00:00+05:30");
  const all = await prisma.project.findMany({
    where: { contractorId: user.id, id: projectId },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      name: true,
      description: true, clientUserId:true,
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
            { OR: [{ startsOn: null }, { startsOn: { lt: new Date(today.getTime()+2*86400000) } }] },
            { OR: [{ endsOn: null }, { endsOn: { gte: today } }] },
          ],
        },
        select: {
          laborUserId: true,
          startsOn:true, endsOn:true,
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
        select: { message: true, createdAt: true, id: true,mediaUrl:true,percentComplete:true },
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
  const onSiteNow = (a:Site["laborAssignments"][number])=> !a.startsOn||a.startsOn<=now;
  const tomorrow = indiaDay(new Date(today.getTime()+86400000));
  const orders = all.flatMap((p) =>
    p.workOrders.map((w) => ({
      p,
      w,
      team: p.laborAssignments.filter((a) => a.workOrderId === w.id && (
       w.description.startsWith("[Planned "+tomorrow+"]") ? (!a.endsOn||a.endsOn.getTime()>=today.getTime()+86400000) : onSiteNow(a))),
    })),
  );
  const open = orders.filter(({ w }) =>
    ["OPEN", "IN_PROGRESS"].includes(w.status),
  );
  const scheduled = open.map(x=>({...x, planned:x.w.description.match(/^\[Planned (\d{4}-\d{2}-\d{2})\]/)?.[1] || ""})).filter(x=>x.planned).sort((a,b)=>a.planned.localeCompare(b.planned));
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
      .flatMap((p) => p.laborAssignments.filter(onSiteNow).map((a) => a.laborUserId)),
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
  const task = (title: string, detail: string, url: string, key: string) => (
    <Link className="cs-task" key={key} href={url}>
      <span>
        <b>{title}</b>
        <small>{detail}</small>
      </span>
      <ChevronRight size={18} />
    </Link>
  );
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
  const identity = (p: Site) => {
    const initial = p.name.trim().split(/\s+/u).filter(w=>w && !/^[·|—-]+$/.test(w)).slice(0,2).map(w=>Array.from(w)[0]).join("").toUpperCase();
    const index = Array.from(p.id).reduce((n,c)=>(31*n+c.charCodeAt(0))>>>0,0);
    const palette=["#dcece0","#f8e4cd","#dbe9f4","#e8e2f4","#f3deda","#e6ebce"];
    const detail = p.description?.match(/^Flat type: (.+?) BHK$/m);
    const area = p.description?.match(/^([0-9]+) sq ft$/m);
    const facts = [detail?.[1] && (detail[1]==="Other"?"Other / villa":detail[1]+" BHK"),area?.[0]].filter(Boolean);
    const update=p.progressUpdates[0];
    return <div className="cs-identity">
      <span aria-hidden="true" style={{background:palette[index%palette.length]}}>{initial||"⌂"}</span>
      <div><strong>{facts.join(" · ") || (update ? "Last update · "+date(update.createdAt) : "No site updates yet")}</strong>
        {facts.length>0 && <small>{update ? "Last update · "+date(update.createdAt) : "No site updates yet"}</small>}
      </div>
    </div>;
  };
  const cards = (list: Site[]) => (
    <div className="cs-cards">
      {list.map((p) => (
        <Link className="cs-card" key={p.id} href={base(p.id)}>
          {identity(p)}
          <div>
            <header>
              <h3>{p.name}</h3>
              <span>{p.status.replace("_", " ").toLowerCase()}</span>
            </header>
            <p>
              {open.filter((o) => o.p === p).length} open work orders ·{" "}
              {waiting.filter((x) => x.p === p).length} awaiting approval
            </p>
            <b>Open project →</b>
          </div>
        </Link>
      ))}
    </div>
  );
  const strip = one && <ProjectNavigation project={one} view={view} />;
  const header = (title: string) => (
    <header>
      <h1>{title}</h1>
    </header>
  );
  if (view === "projects")
    return (
      <div className="cs-page">
        <header>
          <h1>Projects</h1>
          <SiteAction kind="New project" inspect={design} auto={create} />
        </header>
        {cards(all)}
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
            auto={create}
          />
        </header>
        {one && design && <SiteCalendar key={one.id} id={one.id}/>}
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
                      site={p.id}
                      order={w.id}
                      people={people.filter(
                        (t) => !team.some((a) => a.laborUserId === t.id),
                      )}
                    />
                  )}
                  <SiteAction
                    kind="Flag duplicate"
                    site={p.id}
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
                [...p.laborAssignments.filter(onSiteNow), ...p.attendance].map((a) => [
                  a.laborUserId,
                  a.laborUser.name,
                ]),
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
                      site={p.id}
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
                {x.percentComplete!=null&&<small>{x.percentComplete}% complete</small>}
                {x.mediaUrl && /^(https:\/\/|\/api\/worker-media\/)/.test(x.mediaUrl)&&<a className="cs-btn" target="_blank" rel="noreferrer" href={x.mediaUrl}>Open attachment ↗</a>}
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
          <Link className="cs-btn" href={"/contractor/money?projectId="+encodeURIComponent(one.id)}>Expenses, receipts &amp; profit →</Link><h2>Open invoices</h2>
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
  if (one)
    return (
      <div className="cs-page">
        {strip}
        <nav className="cs-hub" aria-label="Project workspace">
          <section>
            <h2>Design &amp; quote</h2>
            {design?<><a href={"/survey-demo.html?project="+encodeURIComponent(one.id)}>Inspection <small>Plan, photos &amp; brief</small></a>
            <Link href={link(one,"floor-plan")} target="_blank" rel="noopener">Design Studio ↗ <small>2D, 3D &amp; materials</small></Link></>:<Link href="/contractor/subscription?feature=design">Design Studio <small>Explore Professional</small></Link>}
            <Link href={link(one,"estimates")}>Estimate <small>{waiting.length ? waiting.length+" awaiting approval" : "Prepare a quote"}</small></Link>
          </section>
          <section>
            <h2>On site</h2>
            <Link href={link(one,"work-orders")}>{design?"Work & calendar":"Work orders"} <small>{open.length} open · {free.length} unassigned</small></Link>
            <Link href={link(one,"team")}>Team <small>{here.size} checked in</small></Link>
            <Link href={link(one,"progress-updates")}>Worker updates <small>Daily progress</small></Link>
          </section>
          <section>
            <h2>Records &amp; money</h2>
            <Link href={link(one,"diary")}>Site diary <small>Notes, photos &amp; bills</small></Link>
            <Link href={"/contractor/money?projectId="+encodeURIComponent(one.id)}>Expenses &amp; profit <small>Record costs</small></Link>
            <Link href={link(one,"payments")}>Payments <small>{one.invoices.length} outstanding invoices</small></Link>
          </section>
        </nav>
        <div className="cs-grid" style={{gridTemplateColumns:"1fr"}}>
          <article>
            <h2>Site details</h2>
            <p style={{whiteSpace:"pre-line"}}>{one.description}</p>
            <p>
              {one.progressUpdates[0]
                ? "Latest site note · " + date(one.progressUpdates[0].createdAt)
                : "No site updates yet."}
            </p>
            {["PLANNING", "ON_HOLD"].includes(one.status) && (
              <>
                <p>Activate this site when workers are ready to report.</p>
                <SiteAction kind="Mark active" site={one.id} />
              </>
            )}
          </article>

        </div>

      </div>
    );
  const pending = waiting.reduce((sum, x) => sum + Number(x.q.amount), 0);
  const stats = [
    {
      name: "Projects",
      number: live.length,
      detail:
        live.filter((p) => p.status === "ACTIVE").length +
        " active · " +
        live.filter((p) => p.status === "PLANNING").length +
        " planning",
      href: "projects",
      Icon: FolderOpen,
    },
    {
      name: "Work orders",
      number: open.length,
      detail: free.length + " unassigned",
      href: "work-orders",
      Icon: ClipboardList,
    },
    {
      name: "Awaiting approval",
      number: waiting.length,
      detail: cash(pending) + " submitted",
      href: "estimates",
      Icon: FileText,
    },
    {
      name: "Attendance",
      number: here.size + " / " + workforce.size,
      detail: "Present or half day",
      href: "attendance",
      Icon: Users,
    },
  ];
  const todayJobs=scheduled.filter(x=>x.planned===day);
  const future=scheduled.filter(x=>x.planned>day);
  const past=scheduled.filter(x=>x.planned<day);
  const workRow=({p,w,planned,team}:typeof scheduled[number])=><Link key={w.id} className="cs-task" href={link(p,"work-orders")}><span><b>{w.title}</b><small>{planned===tomorrow?"Tomorrow":planned===day?"Today":date(new Date(planned+"T00:00:00+05:30"))} · {p.name} · {team.length?team.length+" assigned":"Assign workers"}</small></span><ChevronRight/></Link>;
  return (
    <div className="cs-page cs-today">
      <header>
        <div><h1>Today</h1><p>{date(now)}</p></div>
        {design?<Tomorrow manual={<SiteAction kind="New work order" sites={sites} plannedDay={tomorrow} manual/>}/>:<SiteAction kind="New work order" sites={sites} plannedDay={tomorrow} manual/>}
      </header>
      <div className="cs-grid cs-day">
        <article>
          <h2>Needs attention</h2>
          {tasks.length ? tasks.slice(0,3) : <p>No urgent actions today.</p>}
          {tasks.length>3&&<details><summary>{tasks.length-3} more actions</summary>{tasks.slice(3)}</details>}
          {past.length>0&&<details><summary>{past.length} overdue {past.length===1?"task":"tasks"}</summary>{past.map(workRow)}</details>}
        </article>
        <article>
          <header><h2>Site work</h2><Link href="/contractor/work-orders">All work →</Link></header>
          {todayJobs.length?todayJobs.map(workRow):<p>No work dated today.</p>}
          {future.length>0&&<details open><summary>Upcoming · {future.length}</summary>{future.slice(0,4).map(workRow)}{future.length>4&&<details><summary>See all dates</summary>{future.slice(4).map(workRow)}</details>}</details>}
          <div className="cs-day-links"><Link href="/contractor/attendance">Attendance</Link><Link href="/contractor/progress-updates">Worker updates</Link><Link href="/contractor/diaries">Scan bill</Link></div>
        </article>
      </div>
      <div className="cs-stats">
        {stats.map(({ name, number, detail, href, Icon }) => (
          <Link href={"/contractor/" + href} key={name}>
            <header>
              {name}
              <Icon size={19} />
            </header>
            <strong>{number}</strong>
            <small>{detail}</small>
          </Link>
        ))}
      </div>
      <div className="cs-grid cs-balance">
        <article className="cs-feature">
          <small>{waiting.length ? waiting.some(x=>!x.p.clientUserId)?"Client invites needed":"Waiting on client" : "Estimates"}</small>
          <h1>{waiting.length ? cash(pending) : "Prepare a quote"}</h1>
          {waiting.length ? (
            waiting.map(({ p, q }) => (
              <Link
                className="cs-task"
                href={
                  !p.clientUserId?"/contractor/team?role=client&projectId="+encodeURIComponent(p.id):link(p, "estimates") + "?quote=" + encodeURIComponent(q.id)
                }
                key={q.id}
              >
                <span>
                  <b>{p.name}</b>
                  <small>
                    {q.title} · {cash(Number(q.amount))}{!p.clientUserId?" · Invite client to review →":""}
                  </small>
                </span>
                <ChevronRight />
              </Link>
            ))
          ) : (
            <p>Start with a blank estimate or home template.</p>
          )}
          <Link className="cs-btn" href="/contractor/estimates">
            {waiting.length ? "Review estimates" : "Open estimates"} →
          </Link>
        </article>
      </div>
      <header>
        <h2>Your projects</h2>
        <SiteAction kind="New project" />
      </header>
      {cards(live)}
    </div>
  );
}

