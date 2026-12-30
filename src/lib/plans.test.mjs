// node --experimental-strip-types --test src/lib/plans.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  planIds,
  limits,
  enabled,
  quotaIssue,
  requestIssue,
  plans,
} from "./plans.ts";

const existing = {
  plan: "pro",
  status: "legacy",
  requested: "studio",
  until: null,
};
test("A request confers no privileges before approval", () => {
  assert.equal(enabled(existing).design, true);
  assert.equal(enabled(existing).inspection, false);
  assert.equal(enabled({ ...existing, plan: "starter" }).design, false);
  assert.equal(
    enabled({ ...existing, plan: "studio", status: "active" }).inspection,
    true,
  );
  for (const status of ["suspended", "expired"])
    assert.equal(enabled({ ...existing, status }), null);
});
test("Guard current, pending and over-capacity requests, allow renewals", () => {
  assert.equal(requestIssue(existing, "pro", 1), "Current plan");
  assert.equal(requestIssue(existing, "studio", 1), "Under review");
  assert.equal(
    requestIssue(
      { ...existing, until: "2027-01-15", status: "trial" },
      "pro",
      1,
    ),
    null,
  );
  assert.deepEqual(Object.values(limits), [3, 10, 50]);
  for (const id of planIds) {
    const w = { ...existing, status: "expired", requested: null };
    assert.equal(requestIssue(w, id, limits[id]), null);
    assert.match(
      requestIssue(w, id, limits[id] + 1),
      /Complete 1 active project/,
    );
  }
});
test("Monthly limits are independent and media is Studio-only", () => {
  assert.deepEqual(
    planIds.map((id) => [plans[id].price, plans[id].bill, plans[id].layout]),
    [
      [999, 0, 0],
      [2999, 100, 5],
      [6999, 500, 30],
    ],
  );
  for (const kind of ["bill", "layout"]) {
    assert.ok(quotaIssue("starter", kind, false, 0));
    for (const tier of ["pro", "studio"]) {
      const max = plans[tier][kind];
      assert.equal(quotaIssue(tier, kind, false, max - 1), null);
      assert.match(quotaIssue(tier, kind, false, max), /limit reached/);
    }
  }
  assert.match(quotaIssue("pro", "layout", true, 0), /AI Studio/);
  assert.equal(quotaIssue("studio", "layout", true, 0), null);
});
