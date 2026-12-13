const assert = require("node:assert/strict"),
  ts = require("typescript"),
  fs = require("node:fs");
const mods = {};
function load(file) {
  const code = ts.transpileModule(fs.readFileSync("src/" + file, "utf8"), {
    fileName: file,
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
      module: ts.ModuleKind.CommonJS,
    },
  }).outputText;
  const mod = {};
  new Function("exports", "require", code)(mod, (k) => mods[k] ?? require(k));
  return mod;
}
const lib = (mods["@/lib/quote"] = mods["./quote"] = load("lib/quote.ts"));
const server = (mods["@/lib/quote-server"] = load("lib/quote-server.ts"));
mods["./estimates.css"] = {};
mods["./api-client"] = {};
mods["@/components/dashboard/estimate-studio"] = load(
  "components/dashboard/estimate-studio.tsx",
);
const render = require("react-dom/server").renderToStaticMarkup;
const html = render(load("app/estimate-demo/page.tsx").default());
for (const v of [
  "4 BHK",
  "Bedroom 4",
  "5,73,600",
  "Base cabinets",
  "Client preview",
])
  assert(html.includes(v), v);
assert.equal(lib.total(lib.template(3)), 49920000);
assert.equal(lib.cost({ qty: 1.25, rate: 10.1 }), 1263);
let user = { id: "owner", role: "CONTRACTOR" };
const rows = new Map(),
  invoices = [];
let n = 0;
const tx = {
  project: { findFirst: async () => ({ id: "p" }) },
  estimate: {
    create: async ({ data }) => {
      const row = { ...data, id: data.id || "first", updatedAt: new Date(++n) };
      rows.set(row.id, row);
      return row;
    },
    findFirst: async ({ where }) => {
      const r = rows.get(where.id);
      if (where.projectId) return r?.projectId === where.projectId ? r : null;
      if (
        !r ||
        !(
          where.project.contractorId === "owner" ||
          (where.project.clientUserId === "client" && r.status !== "DRAFT")
        )
      )
        return null;
      return { ...r, project: { clientUserId: "client" } };
    },
    findUnique: async ({ where }) => rows.get(where.id),
    update: async ({ where, data }) => {
      const r = { ...rows.get(where.id), ...data, updatedAt: new Date(++n) };
      rows.set(r.id, r);
      return r;
    },
  },
  invoice: {
    findFirst: async () => invoices[0],
    create: async ({ data }) => invoices.push(data),
  },
};
mods["@/lib/prisma"] = { prisma: { ...tx, $transaction: (f) => f(tx) } };
mods["@/app/api/_utils"] = {
  requireSessionUser: async () => ({ ok: true, user }),
  jsonError: (msg, status) => status,
  jsonOk: (x) => x,
  apiErrorResponse: (e) => {
    if (e.name === "ZodError") return 400;
    throw e;
  },
};
const { POST } = load("app/api/estimates/route.ts"),
  { PATCH } = load("app/api/estimates/[estimateId]/route.ts");
function act(q, action, extra = {}) {
  return PATCH(
    { json: async () => ({ action, stamp: q.updatedAt, ...extra }) },
    { params: Promise.resolve({ estimateId: q.id }) },
  );
}
const owner = user,
  client = { id: "client", role: "USER" };
(async () => {
  const draft = await POST({
    json: async () => ({ projectId: "p", title: "Noida", bedrooms: 4 }),
  });
  assert.equal(lib.total(draft.scope), 57360000);
  user = client;
  assert.equal(await act(draft, "approve"), 404);
  user = { id: "staff", role: "LABOR" };
  assert.equal(await act(draft, "share"), 403);
  user = { id: "wrong", role: "CONTRACTOR" };
  assert.equal(await act(draft, "share"), 404);
  user = owner;
  const v1 = await act(draft, "share");
  assert.equal(await act(v1, "approve"), 403);
  user = client;
  const rejected = await act(v1, "changes", { reason: "Change laminate" });
  user = owner;
  let v2 = await act(rejected, "revise");
  v2.scope.lines[0].rate = 1950;
  v2.scope.change = "New laminate";
  const updated = await act(v2, "save", { scope: v2.scope, title: v2.title });
  assert.equal(await act(v2, "share"), 409);
  const shared = await act(updated, "share");
  assert.equal(shared.version, 2);
  assert.equal(lib.total(shared.scope) - lib.total(v1.scope), 900000);
  assert.equal(lib.total(server.readQuote(rows.get(v1.id)).scope), 57360000);
  user = client;
  const approved = await act(shared, "approve");
  assert.equal(approved.status, "APPROVED");
  user = owner;
  assert.equal(await act(approved, "revise"), 409);
  await act(approved, "invoice");
  assert.equal(invoices[0].status, "DRAFT");
  assert.equal(await act(approved, "invoice"), 409);
  console.log(
    "Local demo rendered. Template totals, rounding, permissions, revisions, approval, conflict and invoicing checks passed.",
  );
})();
