import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";
import { getWorkspace } from "@/lib/workspace";
import { requestPlan } from "@/lib/account-actions";
import { PlanPicker, Notice, Submit } from "@/components/workspace-controls";

const plans: Record<string, string> = {
  starter: "Starter",
  pro: "Professional",
  studio: "AI Studio",
};
export default async function Subscription({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; success?: string }>;
}) {
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  const [{ error, success }, workspace, active] = await Promise.all([
    searchParams,
    getWorkspace(user.id),
    prisma.project.count({
      where: { contractorId: user.id, status: "ACTIVE" },
    }),
  ]);
  const { business, plan, status, until, limit, requested } = workspace;
  return (
    <section className="mx-auto max-w-4xl space-y-6 pb-12">
      <header>
        <p className="text-sm text-stone-600">{business}</p>
        <h1 className="font-serif text-3xl">Subscription</h1>
      </header>
      <Notice error={error} success={success} />
      <div className="grid gap-5 rounded-2xl bg-[#103c34] p-6 text-white sm:grid-cols-2">
        <div>
          <p className="text-sm capitalize text-emerald-100">{status}</p>
          <p className="my-1 text-2xl">{plans[plan] ?? "Existing workspace"}</p>
          {until && (
            <p className="text-sm">
              {status === "trial"
                ? "Trial ends"
                : status === "expired"
                  ? "Expired"
                  : "Access until"}{" "}
              {new Date(until).toLocaleDateString("en-IN", {
                timeZone: "Asia/Kolkata",
                dateStyle: "medium",
              })}
            </p>
          )}
        </div>
        <div>
          <p>
            {active} of {limit} active projects
          </p>
          <progress
            className="my-2 w-full accent-amber-300"
            aria-label="Active projects"
            value={Math.min(active, limit)}
            max={Math.max(1, limit)}
          />
          <p className="text-sm text-emerald-100">Unlimited workers</p>
        </div>
      </div>
      <form
        action={requestPlan}
        className="space-y-5 rounded-2xl border border-stone-200 bg-white p-3 sm:p-5"
      >
        {requested && (
          <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-950">
            Requested plan · {plans[requested] ?? requested}
          </p>
        )}
        <PlanPicker
          current={plan}
          active={active}
          selected={requested ?? (plans[plan] ? plan : "pro")}
        />
        <p className="text-sm text-stone-600">
          The platform team reviews plan requests. Submitting a request does not
          charge you.
        </p>
        <Submit label={requested ? "Update plan request" : "Request plan"} />
      </form>
    </section>
  );
}
