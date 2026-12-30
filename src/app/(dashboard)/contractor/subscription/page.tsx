import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";
import { getWorkspace } from "@/lib/workspace";
import { monthUsage } from "@/lib/shared-ai";
import { requestPlan } from "@/lib/account-actions";
import { SubscriptionPlans } from "@/components/plans";
import { Notice } from "@/components/workspace-controls";
export default async function Subscription({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; success?: string; feature?: string }>;
}) {
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  const [q, w, active, usage] = await Promise.all([
    searchParams,
    getWorkspace(user.id),
    prisma.project.count({
      where: { contractorId: user.id, status: "ACTIVE" },
    }),
    monthUsage(user.id),
  ]);
  return (
    <>
      <Notice
        error={q.error}
        success={
          q.success === "review" && w.requested
            ? "Request sent for review."
            : undefined
        }
      />
      {q.feature === "design" && (
        <p className="mb-4">
          Design Studio requires an active Professional or AI Studio plan.
        </p>
      )}
      <SubscriptionPlans
        key={[w.plan, w.requested, q.success, q.error].join("-")}
        account={{
          business: w.business,
          plan: w.plan,
          requested: w.requested,
          status: w.status,
          until: w.until?.toISOString() ?? null,
          active,
          ...usage,
        }}
        action={requestPlan}
      />
    </>
  );
}
