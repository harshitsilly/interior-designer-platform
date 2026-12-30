export const planIds = ["starter", "pro", "studio"] as const;
export type Plan = (typeof planIds)[number];
export const limits = { starter: 3, pro: 10, studio: 50 } as const;
export const plans = {
  starter: {
    name: "Starter",
    price: 999,
    bill: 0,
    layout: 0,
    design: false,
    inspection: false,
    description: "Manage site work and finances.",
  },
  pro: {
    name: "Professional",
    price: 2999,
    bill: 100,
    layout: 5,
    design: true,
    inspection: false,
    description: "Plan work and present designs in 3D.",
  },
  studio: {
    name: "AI Studio",
    price: 6999,
    bill: 500,
    layout: 30,
    design: true,
    inspection: true,
    description: "Turn site recordings into client presentations.",
  },
} as const;
export function isPlan(value: unknown): value is Plan {
  return planIds.some((id) => id === value);
}
export function enabled(w: { plan: Plan; status: string }) {
  return ["active", "trial", "legacy"].includes(w.status)
    ? plans[w.plan]
    : null;
}
export function requestIssue(
  w: {
    plan: Plan;
    status: string;
    requested: string | null;
    until: Date | string | null;
  },
  target: Plan,
  active: number,
) {
  if (w.status === "suspended") return "Contact support to restore access.";
  if (w.requested === target) return "Under review";
  if (w.plan === target && !w.until && enabled(w)) return "Current plan";
  const extra = active - limits[target];
  return extra > 0
    ? "Complete " +
        extra +
        " active project" +
        (extra === 1 ? "" : "s") +
        " first."
    : null;
}
export function quotaIssue(
  plan: Plan,
  kind: "bill" | "layout",
  media: boolean,
  used: number,
) {
  const tier = plans[plan];
  if (media && !tier.inspection)
    return "Voice and video analysis require AI Studio.";
  if (!tier[kind]) return "AI tools require Professional or AI Studio.";
  if (used >= tier[kind])
    return (
      "Monthly " +
      (kind === "bill" ? "bill scan" : "design generation") +
      " limit reached. Allowances reset on the 1st (IST)."
    );
  return null;
}
