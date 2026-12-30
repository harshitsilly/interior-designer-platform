import { createHash } from "node:crypto";
import { firstPlan, programme, timeline } from "./programme";
import { indiaDay } from "./daily";

export type Order = {
  id: string;
  title: string;
  description: string;
  status: string;
  updatedAt: Date;
  progressUpdates: { id: string; message: string; createdAt: Date }[];
  laborAssignments: { laborUserId: string; laborUser: { name: string } }[];
};
export type Source = {
  id: string;
  name: string;
  createdAt: Date;
  status: string;
  workOrders: Order[];
};
export type Calendar = {
  id: string;
  start: string;
  revision: number;
  plan: unknown;
};
export type Proposal = {
  key: string;
  title: string;
  notes: string;
  reason: string;
  team: string[];
  kind: "stage" | "continue" | "review" | "planned";
};
export type DayPlan = {
  date: string;
  sites: { id: string; name: string; note: string; items: Proposal[] }[];
  people: { id: string; name: string }[];
};
export const nextDay = (now: Date) =>
  indiaDay(new Date(now.getTime() + 86400000));
export const plannedDate = (description: string) =>
  description.match(/^\[Planned (\d{4}-\d{2}-\d{2})\]/)?.[1] || "";
export const normalize = (s: string) =>
  s.trim().replace(/\s+/g, " ").toLowerCase();
export function propose(
  source: Source,
  calendar: Calendar | undefined,
  date: string,
) {
  const { id, name, workOrders } = source;
  if (source.status !== "ACTIVE") return null;
  const result: DayPlan["sites"][number] = { id, name, items: [], note: "" };
  const parsed = programme.safeParse(calendar?.plan);
  // New active sites store {} until the calendar is first saved.
  if (
    calendar?.plan != null &&
    !parsed.success &&
    JSON.stringify(calendar.plan) !== "{}"
  ) {
    result.note = "Check the saved calendar before planning.";
    return result;
  }
  const plan = parsed.success
    ? parsed.data
    : firstPlan(calendar?.start || indiaDay(source.createdAt), 0);
  const off = !plan.sundays && new Date(date).getUTCDay() === 0;
  const rows = timeline(plan);
  const stages = rows.filter(
    (s) => s.days && !s.done && s.from <= date && date <= s.to,
  );
  if (off) result.note = "Sunday off in the site calendar.";
  else if (!stages.length)
    result.note = "No unfinished stage scheduled for this date.";
  else if (!parsed.success)
    result.note =
      "Suggested dates from the default calendar. Check the stage before approval.";
  const active = workOrders.filter((w) =>
    ["OPEN", "IN_PROGRESS"].includes(w.status),
  );
  const stageFor = (w: Order) =>
    stages.find(
      (s) => normalize(w.title) === normalize(s.name) || w.id === stageKey(s),
    );
  function stageKey(s: (typeof stages)[number]) {
    return (
      "stage-" +
      createHash("sha256")
        .update(JSON.stringify([id, s.from, s.i]))
        .digest("hex")
        .slice(0, 28)
    );
  }
  if (!off && parsed.success && stages.length) {
    const prior = rows.filter((s) => s.days && !s.done && s.to < date).at(-1);
    if (prior)
      result.note =
        "Earlier stage still open · " +
        prior.name +
        ". Check before approving.";
  }
  const finishedKeys = new Set(rows.filter((s) => s.done).map(stageKey));
  for (const w of active) {
    const day = plannedDate(w.description);
    const item: Proposal = {
      key: w.id,
      title: w.title,
      notes: w.description.replace(/^\[Planned \d{4}-\d{2}-\d{2}\]\s*/, ""),
      reason: "",
      team: w.laborAssignments.map((a) => a.laborUser.name),
      kind: "continue",
    };
    if (day > date) continue;
    const flag = w.progressUpdates.some((u) =>
      u.id.startsWith("issue-review-"),
    );
    const daily = w.progressUpdates.filter((u) => u.id.startsWith("daily-"));
    const latest = daily[0];
    const lastDay = latest ? indiaDay(latest.createdAt) : "";
    const cutoff = lastDay ? Date.parse(lastDay + "T00:00:00+05:30") : 0;
    const reports = daily.filter((u) => u.createdAt.getTime() >= cutoff);
    const paused = reports.some((u) => u.message.endsWith(" · Paused"));
    const complete = reports.some((u) =>
      u.message.endsWith(" · Reported complete"),
    );
    const issue = w.progressUpdates.find(
      (u) =>
        u.id.startsWith("issue-") &&
        !u.id.startsWith("issue-review-") &&
        (!latest || indiaDay(u.createdAt) >= indiaDay(latest.createdAt)),
    );
    const skipped = finishedKeys.has(w.id);
    if (flag || paused || complete || issue || skipped) {
      item.kind = "review";
      item.reason = skipped
        ? "Stage marked done. Review this open order."
        : flag
          ? "Possible duplicate"
          : paused || issue
            ? issue?.message || "Worker paused work"
            : "Completion reported. Verify before closing.";
    } else if (day === date) {
      item.kind = "planned";
      item.reason = "Already planned";
    } else {
      if (
        off ||
        (!day && !stageFor(w) && w.status !== "IN_PROGRESS" && !latest)
      )
        continue;
      item.reason = day
        ? "Move from " + day
        : stageFor(w)
          ? "Existing order for this stage"
          : "Work in progress";
      if (latest) item.reason += " · " + latest.message;
    }
    result.items.push(item);
  }
  if (!off)
    for (const s of stages) {
      const key = stageKey(s);
      if (
        workOrders.some(
          (w) =>
            w.id === key ||
            (normalize(w.title) === normalize(s.name) &&
              (active.includes(w) || plannedDate(w.description) === date)),
        )
      )
        continue;
      if (result.items.some((i) => normalize(i.title) === normalize(s.name)))
        continue;
      result.items.push({
        key,
        title: s.name,
        notes: "",
        team: [],
        kind: "stage",
        reason: "Calendar · " + s.from + " to " + s.to,
      });
    }
  return result;
}
