const assert = require("node:assert/strict");
const ts = require("typescript");
const fs = require("node:fs");
const rows = new Map();
let role = "LABOR",
  assigned = true,
  shift = null;
const tx = {
  attendance: {
    findUnique: async () => shift,
    findFirst: async () =>
      shift?.checkInAt && !shift.checkOutAt ? shift : null,
    createMany: async ({ data }) => {
      if (!shift) shift = { ...data[0], checkOutAt: null };
    },
    updateMany: async ({ where, data }) => {
      if (
        shift &&
        Object.keys(data).every(
          (key) => where[key] === null && shift[key] === null,
        )
      )
        Object.assign(shift, data);
    },
  },
  laborAssignment: {
    findFirst: async () =>
      assigned
        ? {
            projectId: "site",
            workOrder: { projectId: "site", title: "Marble flooring" },
          }
        : null,
  },
  progressUpdate: {
    upsert: async ({ where, create, update }) =>
      rows.set(
        where.id,
        rows.has(where.id) ? { ...rows.get(where.id), ...update } : create,
      ),
    deleteMany: async ({ where }) => rows.delete(where.id),
  },
};
const mocks = {
  "@/app/api/_utils": {
    requireSessionUser: async () => ({
      ok: true,
      user: { id: "worker", role },
    }),
    jsonOk: (data) => ({ data }),
    jsonError: (_, status) => ({ status }),
    apiErrorResponse: () => ({ status: 400 }),
  },
  "@/lib/prisma": { prisma: { ...tx, $transaction: (fn) => fn(tx) } },
  "@/lib/worker-media": {
    storeWorkerMedia: async () => "/api/worker-media/mock",
  },
};
function load(path) {
  const exports = {};
  const result = ts.transpileModule(
    fs.readFileSync("src/" + path + ".ts", "utf8"),
    {
      compilerOptions: {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.CommonJS,
      },
    },
  );
  new Function("exports", "require", result.outputText)(
    exports,
    (key) => mocks[key] ?? require(key),
  );
  return exports;
}
mocks["./daily"] = mocks["@/lib/daily"] = load("lib/daily");
mocks["@/lib/daily-server"] = load("lib/daily-server");
mocks["@/lib/worker-report"] = load("lib/worker-report");
const mark = load("app/api/worker-shift/route").POST;
const send = load("app/api/worker-report/route").POST;
const day = mocks["@/lib/daily"].indiaDay(new Date());
const attendance = (action) =>
  mark({ json: async () => ({ projectId: "site", day, action }) });
const submit = (status, reason) => {
  const body = new FormData();
  body.set(
    "report",
    JSON.stringify({ order: "order", day, status, reason, quantity: 40 }),
  );
  if (status === "Paused")
    body.set("photo", new File(["photo"], "photo.jpg", { type: "image/jpeg" }));
  return send({ formData: async () => body });
};
(async () => {
  assert.equal((await submit("Continuing", "")).status, 409);
  assigned = false;
  assert.equal((await attendance("in")).status, 409);
  assigned = true;
  await attendance("in");
  const original = shift.checkInAt;
  await attendance("in");
  assert.equal(shift.checkInAt, original);
  const reason = "Material delivery delayed";
  assert.match((await submit("Paused", reason)).data.message, /40 sq ft/);
  const publicRow = [...rows.values()].find((row) =>
    row.id.startsWith("daily-"),
  );
  assert.equal(publicRow.mediaUrl, null);
  assert(!publicRow.message.includes(reason));
  assert(
    [...rows.values()].some(
      (row) => row.id.startsWith("issue-media-") && row.mediaUrl,
    ),
  );
  assert([...rows.values()].some((row) => row.message.includes(reason)));
  await submit("Continuing", "");
  assert(![...rows.values()].some((row) => row.message.includes(reason)));
  await attendance("out");
  assert.equal(shift.checkInAt, original);
  assert(shift.checkOutAt);
  assert.equal((await submit("Continuing", "")).status, 409);
  role = "USER";
  assert.equal((await attendance("in")).status, 403);
  console.log(
    "Worker shift, checkout, assignment, and report privacy checks passed",
  );
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
