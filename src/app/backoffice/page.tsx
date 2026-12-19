import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { operator } from "@/lib/office";
import { effective, type Workspace } from "@/lib/workspace";
import { Verify } from "./verify";
import {
  exitOffice,
  manage,
  sendLink,
  configureAI,
  addSociety,
} from "./actions";
import { sharedKey, usage, freeAllowance } from "@/lib/shared-ai";
import { Submit } from "@/components/workspace-controls";
const control = "rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm";
const price = { starter: 999, pro: 2999, studio: 6999 };
export default async function Office({
  searchParams,
}: {
  searchParams: Promise<{ message?: string; q?: string }>;
}) {
  const { message, q = "" } = await searchParams;
  const actor = await operator();
  const banner = message && (
    <p role="status" className="my-4 rounded-xl p-4 bg-amber-50 text-amber-950">
      {message}
    </p>
  );
  if (!actor)
    return (
      <main className="min-h-screen bg-emerald-950 p-5 grid place-items-center">
        <div className="bg-stone-50 text-emerald-950 p-8 w-full max-w-md rounded-3xl space-y-5">
          <p className="uppercase text-xs tracking-widest">
            Interior Studio · Private
          </p>
          <h1 className="font-serif text-4xl">Backoffice</h1>
          <p>
            Only verified platform owners can access workspace and subscription
            records.
          </p>
          <Verify />
          {banner}
          <form action={sendLink} className="grid gap-4">
            <label>
              Owner email
              <input
                name="email"
                type="email"
                required
                className={control + " block mt-2 w-full"}
              />
            </label>
            <Submit label="Send sign-in link" />
          </form>
          <Link className="block underline" href="/?signin=1">
            Return to project sign-in
          </Link>
        </div>
      </main>
    );
  const data = await prisma.$queryRaw<
    (Workspace & { email: string; sites: number })[]
  >`SELECT w.owner_id id,business,phone,plan,requested,w.status,valid_until AS until,u.email,(SELECT count(*)::int FROM "Project" p WHERE p."contractorId"=w.owner_id AND p.status='ACTIVE') sites FROM interior_ops.workspaces w JOIN "User" u ON w.owner_id=u.id ORDER BY w.created_at DESC`;
  const history = await prisma.$queryRaw<
    { business: string; action: string; details: string; created_at: Date }[]
  >`SELECT business,action,details,h.created_at FROM interior_ops.history h JOIN interior_ops.workspaces w USING(owner_id) ORDER BY h.id DESC LIMIT 20`;
  const [aiKey, aiCounts, directory] = await Promise.all([
    sharedKey(),
    usage(),
    prisma.$queryRaw<
      { city: string; count: number }[]
    >`SELECT city,count(*)::int count FROM interior_ops.societies GROUP BY city ORDER BY city`,
  ]);
  const quota=await freeAllowance(aiKey);
  const envKey = !!process.env.OPENROUTER_API_KEY;
  const rows = data.map((w) => ({ ...w, ...effective(w) }));
  const paid = rows.filter((w) => w.status === "active");
  return (
    <main className="min-h-screen bg-stone-100 text-emerald-950 p-4 md:p-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex flex-wrap justify-between gap-4">
          <div>
            <p>Interior Studio / Backoffice</p>
            <h1 className="font-serif text-4xl mt-2">Contractor workspaces</h1>
          </div>
          <form action={exitOffice}>
            <button className={control}>Sign out</button>
          </form>
        </header>
        {banner}
        <section className="rounded-2xl bg-white p-5 space-y-4 border border-stone-200">
          <h2 className="text-2xl font-serif">Shared AI service</h2>
          <p>
            {aiKey ? "Configured" : "Waiting for a platform API key"} ·{" "}
            {quota ? quota.remaining+" of "+quota.limit+" free requests remaining on OpenRouter. " : ""}{aiCounts.total} platform attempts in the last 24
            hours.
          </p>
          <p>
            One free-model connection for all contractors. No customer account
            connection required.
          </p>
          {envKey ? (
            <p>Managed by Vercel environment variable.</p>
          ) : (
            <>
              <form action={configureAI} className="grid gap-3 sm:max-w-lg">
                <label>
                  OpenRouter API key
                  <input
                    name="api_key"
                    type="password"
                    autoComplete="off"
                    required
                    className={control + " block mt-2 w-full"}
                    placeholder="sk-or-…"
                  />
                </label>
                <p className="text-sm">
                  <a
                    href="https://openrouter.ai/settings/keys"
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                  >
                    Create a key in OpenRouter ↗
                  </a>
                  . Enter it here once. It is encrypted and never returned to a
                  browser.
                </p>
                <Submit
                  label={aiKey ? "Replace shared key" : "Save shared key"}
                />
              </form>
              {aiKey && (
                <form action={configureAI}>
                  <button
                    type="submit"
                    name="action"
                    value="disable"
                    className={control}
                  >
                    Disable shared AI
                  </button>
                </form>
              )}
            </>
          )}
        </section>
        <section className="rounded-2xl bg-white p-5 space-y-4 border border-stone-200">
          <h2 className="text-2xl font-serif">
            NCR society directory · {directory.reduce((s, r) => s + r.count, 0)}
          </h2>
          <p>{directory.map((r) => r.city + " " + r.count).join(" · ")}</p>
          <p className="text-sm">
            Location suggestions only. Verify each site. Add missing societies
            from a trustworthy public source.
          </p>
          <form action={addSociety} className="grid gap-3 sm:grid-cols-2">
            <label>
              Name
              <input
                name="name"
                className={control + " block w-full"}
                required
                maxLength={120}
              />
            </label>
            <label>
              City
              <select name="city" className={control + " block w-full"}>
                {[
                  "Noida",
                  "Greater Noida West",
                  "Greater Noida",
                  "Ghaziabad",
                  "Gurugram",
                  "Faridabad",
                  "Delhi",
                  "Other NCR",
                ].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label>
              Sector / locality
              <input
                name="locality"
                className={control + " block w-full"}
                required
                maxLength={120}
              />
            </label>
            <label>
              Source URL
              <input
                name="source"
                type="url"
                className={control + " block w-full"}
                required
                maxLength={1000}
              />
            </label>
            <Submit label="Add society" />
          </form>
        </section>
        <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            ["Businesses", rows.length],
            ["Trials", rows.filter((w) => w.status === "trial").length],
            ["Requests", rows.filter((w) => w.requested).length],
            [
              "Monthly plan value",
              "₹" +
                paid
                  .reduce((n, w) => n + price[w.plan], 0)
                  .toLocaleString("en-IN"),
            ],
          ].map(([k, v]) => (
            <div className="bg-emerald-950 p-5 rounded-2xl text-white" key={k}>
              <p className="text-emerald-100 text-sm">{k}</p>
              <strong className="text-3xl">{v}</strong>
            </div>
          ))}
        </section>
        <div className="flex flex-wrap justify-between gap-4">
          <form>
            <input
              aria-label="Search businesses"
              className={control}
              placeholder="Business or email"
              name="q"
              defaultValue={q}
            />
            <button className={control}>Search</button>
          </form>
          <Link href="/signup" className={control}>
            Open contractor registration ↗
          </Link>
        </div>
        <p className="text-sm">
          Monthly plan value covers active subscriptions. Record approvals here
          after collecting payment separately.
        </p>
        {rows
          .filter((w) =>
            (w.business + " " + w.email)
              .toLowerCase()
              .includes(q.toLowerCase()),
          )
          .map((w) => (
            <details className="bg-white p-5 rounded-2xl" key={w.id}>
              <summary className="cursor-pointer">
                <strong>{w.business}</strong> · {w.plan} · {w.status} ·{" "}
                {w.sites} active sites{" "}
                {w.requested && (
                  <span className="text-amber-800">
                    {" "}
                    · Requested {w.requested}
                  </span>
                )}
              </summary>
              <p className="my-4">
                {w.email} · {w.phone} · Valid until{" "}
                {w.until?.toLocaleDateString("en-IN") || "—"}
              </p>
              <form action={manage} className="flex flex-wrap gap-2">
                <input type="hidden" name="id" value={w.id} />
                <select
                  name="plan"
                  aria-label="Plan"
                  defaultValue={w.requested || w.plan}
                  className={control}
                >
                  <option value="starter">Starter</option>
                  <option value="pro">Professional</option>
                  <option value="studio">AI Studio</option>
                </select>
                <input
                  name="reference"
                  aria-label="Payment or approval reference"
                  placeholder="Payment or approval ref"
                  className={control}
                  maxLength={100}
                />
                {w.status !== "suspended" && (
                  <button
                    className="bg-emerald-900 text-white rounded-xl px-4 py-2"
                    name="action"
                    value="activate"
                  >
                    Approve for one month
                  </button>
                )}
                {["trial", "expired"].includes(w.status) && (
                  <button className={control} name="action" value="extend">
                    Extend trial 7 days
                  </button>
                )}
                <button
                  name="action"
                  value={w.status === "suspended" ? "restore" : "suspend"}
                  className={control}
                >
                  {w.status === "suspended"
                    ? "Restore access"
                    : "Suspend contractor"}
                </button>
              </form>
            </details>
          ))}
        <h2 className="text-2xl font-serif">Recent decisions</h2>
        {!history.length && <p>No decisions recorded yet.</p>}
        {history.map((h, i) => (
          <p key={i}>
            {h.created_at.toLocaleString("en-IN")} · {h.business} · {h.action} ·{" "}
            {h.details.split("|").slice(1).join(" · ")}
          </p>
        ))}
      </div>
    </main>
  );
}
