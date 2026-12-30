// Run with npx tsx --test tests/tomorrow.test.ts
import test from "node:test";
import assert from "node:assert/strict";
import { firstPlan } from "../src/lib/programme";
import { propose, nextDay, type Source, type Order } from "../src/lib/tomorrow";
const today = new Date("2026-12-30T18:29:00Z");
const date = "2026-12-31";
const site: Source = {
  id: "flat",
  name: "Irish Pearls",
  createdAt: today,
  status: "ACTIVE",
  workOrders: [],
};
const cal = { id: site.id, start: date, revision: 1, plan: firstPlan(date, 1) };
const order: Order = {
  id: "o",
  status: "OPEN",
  title: "Kitchen",
  description: "[Planned 2026-12-30] Doors",
  updatedAt: today,
  progressUpdates: [],
  laborAssignments: [],
};
function get(workOrders: Order[] = []) {
  return propose({ ...site, workOrders }, cal, date)!.items;
}
test("tomorrow rolls over at India midnight", () => {
  assert.equal(nextDay(today), date);
  assert.equal(nextDay(new Date("2026-12-30T18:30:00Z")), "2027-01-01");
});
test("suggest without mutating the calendar and skip inactive sites", () => {
  const before = JSON.stringify(cal);
  assert.equal(get()[0].kind, "stage");
  assert.equal(JSON.stringify(cal), before);
  for (const status of ["ON_HOLD", "PLANNING", "CANCELLED", "COMPLETED"])
    assert.equal(propose({ ...site, status }, cal, date), null);
  assert.equal(propose(site, undefined, date)?.items.length, 1);
  assert.equal(
    propose(
      { ...site, createdAt: new Date("2024-01-01") },
      { ...cal, plan: {} },
      date,
    )?.items.length,
    1,
  );
  assert.equal(
    propose(site, { ...cal, plan: { broken: true } }, date)?.items.length,
    0,
  );
});
test("respect Sunday, overlapping trades, completed and skipped steps", () => {
  const plan = firstPlan(date, 1);
  plan.steps[1].gap = -2;
  assert.equal(propose(site, { ...cal, plan }, date)?.items.length, 2);
  plan.steps[0].done = true;
  assert.equal(propose(site, { ...cal, plan }, date)?.items.length, 1);
  plan.steps[1].days = 0;
  assert.equal(propose(site, { ...cal, plan }, date)?.items.length, 0);
  const sunday = "2027-01-03";
  assert.equal(
    propose({ ...site, workOrders: [order] }, cal, sunday)?.items.length,
    0,
  );
  assert.equal(
    propose(site, { ...cal, plan: { ...cal.plan, sundays: true } }, sunday)
      ?.items.length,
    1,
  );
});
test("carry work forward with team and avoid duplicates even for a renamed stage", () => {
  const w = {
    ...order,
    laborAssignments: [{ laborUserId: "x", laborUser: { name: "Ram" } }],
  };
  const tasks = get([w]);
  assert.equal(tasks[0].notes, "Doors");
  assert.deepEqual(tasks[0].team, ["Ram"]);
  assert.equal(tasks[0].kind, "continue");
  assert.equal(
    get([{ ...w, title: " " + tasks[1].title.toUpperCase() }]).length,
    1,
  );
  const saved = {
    ...w,
    id: tasks[1].key,
    description: "[Planned " + date + "] Doors",
  };
  assert.deepEqual(
    get([saved]).map((i) => i.kind),
    ["planned"],
  );
  assert.equal(get([{ ...saved, status: "DONE" }]).length, 0);
  assert.equal(
    get([{ ...w, description: "[Planned 2027-01-02] Kitchen" }]).length,
    1,
  );
});
test("hold paused, flagged and reported complete work for review", () => {
  for (const [id, message] of [
    ["daily-x", "Kitchen · Paused"],
    ["daily-y", "Bedroom · Reported complete"],
    ["issue-z", "Blocked · Materials needed"],
    ["issue-review-x", "Possible duplicate"],
  ]) {
    const w = {
      ...order,
      progressUpdates: [{ id, message, createdAt: today }],
    };
    assert.equal(get([w])[0].kind, "review");
  }
});
