import { randomUUID } from "node:crypto";
import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireDashboardSession } from "@/lib/dashboard-auth";
import { indiaDay } from "@/lib/daily";
import { approvedWork } from "@/components/dashboard/approved-work";
import "./money.css";


const categories = [
  "Materials",
  "Labour",
  "Transport",
  "Subcontract",
  "Other",
  "Client receipt",
] as const;
const path = "/contractor/money";
const url = (id: string) => path + "?projectId=" + encodeURIComponent(id);
const entry = z
  .object({
    id: z.uuid(),
    category: z.enum(categories),
    amount: z
      .string()
      .trim()
      .regex(/^\d{1,12}(\.\d{1,2})?$/)
      .refine((x) => Number(x) > 0),
    day: z.iso
      .date()
      .refine((d) => d >= "1900-01-01" && d <= indiaDay(new Date())),
    note: z.string().trim().min(1).max(240),
    bill: z.string().regex(/^[a-zA-Z0-9_-]{0,120}$/),
  })
  .refine((e) => !e.bill || e.category !== "Client receipt");
async function save(project: string, f: FormData) {
  "use server";
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  const parsed = entry.safeParse(Object.fromEntries(f));
  if (!parsed.success) redirect(url(project) + "&result=invalid");
  const { id, category, amount, day, note, bill } = parsed.data;
  const n =
    await prisma.$executeRaw`insert into interior_ops.ledger(id,project_id,owner_id,category,amount,day,note,bill)
 select ${id}::uuid,p.id,p."contractorId",${category},${amount}::numeric,${day}::date,${note},${bill || null}
 from public."Project" p where p.id=${project} and p."contractorId"=${user.id} on conflict do nothing`;
  revalidatePath(path);
  redirect(url(project) + "&result=" + (n ? "saved" : "duplicate"));
}
async function cancel(project: string, id: string) {
  "use server";
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  const n =
    await prisma.$executeRaw`update interior_ops.ledger l set voided_at=now() from public."Project" p
 where l.id=${id}::uuid and l.project_id=${project} and p.id=l.project_id and p."contractorId"=${user.id} and l.owner_id=${user.id} and l.voided_at is null`;
  revalidatePath(path);
  redirect(url(project) + "&result=" + (n ? "voided" : "duplicate"));
}
type Row = {
  id: string;
  category: string;
  amount: string;
  note: string;
  day: string;
  bill: string | null;
  voided: boolean;
};
const cash = (p: number) =>
  (p / 100).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
const paise = (v: string) => Math.round(Number(v) * 100);
const messages: Record<string, string> = {
  saved: "Entry saved.",
  voided: "Entry voided. Totals updated.",
  invalid:
    "Check the date, description and positive amount with up to two decimals.",
  duplicate: "No changes made. Check the existing entries before retrying.",
};
export default async function Money({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  const q = await searchParams;
  const sites = await prisma.project.findMany({
    where: { contractorId: user.id },
    select: { id: true, name: true, status: true },
    orderBy: { name: "asc" },
  });
  if (!sites.length)
    return (
      <div className="cs-page">
        <h1>Money</h1>
        <Link href="/contractor/projects?create=1">
          Create your first project →
        </Link>
      </div>
    );
  if (!q.projectId) {
    const sums = await prisma.$queryRaw<{project_id:string; cost:string; received:string}[]>`
      SELECT project_id,
        COALESCE(SUM(amount) FILTER (WHERE category <> 'Client receipt'), 0)::text AS cost,
        COALESCE(SUM(amount) FILTER (WHERE category = 'Client receipt'), 0)::text AS received
      FROM interior_ops.ledger
      WHERE owner_id=${user.id} AND voided_at IS NULL GROUP BY project_id`;
    const amounts = new Map(sums.map(row => [row.project_id,row]));
    const list = sites.map(site => {
      const row=amounts.get(site.id);
      return {...site,cost:paise(row?.cost || "0"),received:paise(row?.received || "0")};
    });
    return <section className="ledger cs-ledger-home">
      <div className="iw-line"><h1>Money</h1><div className="iw-buttons"><Link href="/contractor/estimates">Estimates</Link><Link href="/contractor/invoices">Invoices &amp; payments</Link></div></div>
      <div className="cs-totals">
        <div>Cash balance<strong>{cash(list.reduce((total,p)=>total+p.received-p.cost,0))}</strong></div>
        <div>Expenses<strong>{cash(list.reduce((total,p)=>total+p.cost,0))}</strong></div>
        <div>Client receipts<strong>{cash(list.reduce((total,p)=>total+p.received,0))}</strong></div>
      </div>
      <p>Cash balance is receipts minus recorded costs. Open a flat to add a bill or review profit.</p>
      <div className="cs-ledger-list">{list.map(p=><Link key={p.id} href={url(p.id)}>
        <strong>{p.name}</strong>
        <span>Expenses <b>{cash(p.cost)}</b></span>
        <span>Received <b>{cash(p.received)}</b></span>
        <span aria-hidden="true">→</span>
      </Link>)}</div>
    </section>;
  }
  const project = sites.find(p=>p.id===q.projectId);
  if (!project) notFound();
  const id = project.id;
  const [quotes, rows] = await Promise.all([
    prisma.estimate.findMany({
      where: { projectId: id, project: { contractorId: user.id } },
      select: { id: true, status: true, amount: true },
    }),
    prisma.$queryRaw<
      Row[]
    >`select id::text,category,amount::text,note,day::text,bill,voided_at is not null as voided from interior_ops.ledger where project_id=${id} and owner_id=${user.id} order by day desc,created_at desc`,
  ]);
  const {approved,value}=approvedWork(quotes);
  const totals = categories.map((c) =>
    rows.reduce(
      (s, r) => (!r.voided && r.category === c ? s + paise(r.amount) : s),
      0,
    ),
  );
  const received = totals.pop()!;
  const costs = totals.reduce((s, n) => s + n, 0),
    profit = value - costs;
  const today = indiaDay(new Date());
  const posted = q.bill && rows.some((r) => r.bill === q.bill && !r.voided);
  const bill = posted ? "" : q.bill || "";
  const receipt = !bill && q.entry==="receipt";
  const base = "/contractor/projects/" + encodeURIComponent(id);
  return (
    <div className="ledger">
      <Link href={path}>All project balances →</Link>
      <h1>{project.name}</h1>
      {q.result && Object.hasOwn(messages, q.result) && (
        <p role="status">{messages[q.result]}</p>
      )}
      {posted && (
        <p role="status">
          This bill has already been recorded. See the highlighted entry below.
        </p>
      )}
      <section className="metrics">
        <div>
          Projected profit<strong>{value ? cash(profit) : "—"}</strong>
          {value
            ? ((profit * 100) / value).toFixed(1) + "% margin"
            : "Awaiting approval"}
        </div>
        <div>
          Approved work<strong>{cash(value)}</strong>
          <Link href={base + "/estimates"}>
            {approved.length} approved · Estimates →
          </Link>
        </div>
        <div>
          Expenses<strong>{cash(costs)}</strong>
          <a href="#history">View entries ↓</a>
        </div>
        <div>
          Client receipts<strong>{cash(received)}</strong>
          <a href="#history">View receipts ↓</a> · {received > value ? "Above approved by " : "Uncollected "}
          {cash(Math.abs(value - received))}
        </div>
      </section>
      <p>
        Projected profit is approved work minus recorded expenses. Cash balance is receipts minus expenses.
        Include remaining costs for a full forecast. Record receipts here
        separately, even for paid invoices. Entries do not update invoice
        status.
      </p>
      <div className="books">
        <article id="add-entry" style={{scrollMarginTop:16}}>
          <h2>{bill ? "Review diary bill" : receipt ? "Money received" : "Add expense"}</h2>
          {!bill && <div className="in-entry">
            <Link aria-current={!receipt?"page":undefined} href={url(id)+"#add-entry"}>Expense</Link>
            <Link aria-current={receipt?"page":undefined} href={url(id)+"&entry=receipt#add-entry"}>Money received</Link>
          </div>}
          <p>Project · <strong>{project.name}</strong></p>
          <form key={randomUUID()} action={save.bind(null, id)}>
            <input type="hidden" name="id" value={randomUUID()} />
            <input type="hidden" name="bill" value={bill} />
            <label>
              Category
              <select name="category" defaultValue={receipt?"Client receipt":"Materials"}>
                {categories
                  .filter((c) => receipt ? c === "Client receipt" : c !== "Client receipt")
                  .map((c) => (
                    <option key={c}>{c}</option>
                  ))}
              </select>
            </label>
            <label>
              Amount (₹)
              <input
                name="amount"
                required
                inputMode="decimal"
                type="number"
                min="0.01"
                max="999999999999.99"
                step="0.01"
                defaultValue={bill ? q.amount : ""}
                placeholder="0.00"
              />
            </label>
            <label>
              Date
              <input
                type="date"
                name="day"
                required
                min="1900-01-01"
                max={today}
                defaultValue={(bill && q.day) || today}
              />
            </label>
            <label>
              Details
              <input
                name="note"
                required
                pattern=".*\S.*"
                maxLength={240}
                placeholder="Vendor, work or payment reference"
                defaultValue={bill ? "Diary bill" : ""}
              />
            </label>
            <button>{receipt ? "Save receipt" : "Save expense"}</button>
            {receipt ? <Link href={base + "/payments"}>View invoices and payments →</Link> : <Link href={base + "/diary"}>Scan a bill in the diary →</Link>}
          </form>
        </article>
        <article id="history">
          <h2>Project ledger</h2>
          {totals.map((t, i) =>
            t > 0 ? (
              <div className="split" key={i}>
                <span>{categories[i]}</span>
                <b>{cash(t)}</b>
              </div>
            ) : null,
          )}
          {!rows.length && (
            <p>
              Add your first expense or client receipt to start tracking this
              site.
            </p>
          )}
          {rows.map((r) => (
            <div
              key={r.id}
              className="record"
              style={{
                background: r.bill && r.bill === q.bill ? "#fff4d6" : undefined,
              }}
            >
              <div className="split">
                <b>{r.category}</b>
                <b
                  style={{ textDecoration: r.voided ? "line-through" : "none" }}
                >
                  {r.category === "Client receipt" ? "+" : "−"}
                  {cash(paise(r.amount))}
                </b>
              </div>
              {r.note}
              <br />
              <small>
                {r.day.split("-").reverse().join("/")}{" "}
                {r.bill ? " · Diary bill" : ""}
              </small>
              {r.voided ? (
                <small> · Voided</small>
              ) : (
                <details>
                  <summary>Correct entry</summary>
                  <form action={cancel.bind(null, id, r.id)}>
                    Void this entry and add a replacement if needed. The
                    original will stay visible.<button>Confirm void</button>
                  </form>
                </details>
              )}
            </div>
          ))}
        </article>
      </div>
    </div>
  );
}
