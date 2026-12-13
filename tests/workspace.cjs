const ts = require("typescript"),
  fs = require("fs"),
  assert = require("node:assert/strict"),
  React = require("react"),
  render = require("react-dom/server").renderToStaticMarkup;
let language = "hi",
  sites = [],
  projectQueries = 0;
const mocks = {
  "./language-context": { useLanguage: () => ({ language }) },
  "./worker-home": {},
  "./site-actions": { SiteAction: ({ kind }) => kind },
  "./quote-page": { QuotePage: ({projectId}) => "Estimates for "+projectId },
  "@/lib/dashboard-auth": {
    requireDashboardSession: async () => ({ user: { id: "owner" } }),
  },
  "@/lib/quote-server": { successor: (id) => "rev-" + id },
  "@/lib/prisma": {
    prisma: {
      project: {
        findMany: async ({ where }) => {
          projectQueries++;
          assert.equal(where.contractorId, "owner");
          return sites;
        },
      },
      progressUpdate: { findMany: async () => [] },
      user: { findMany: async () => [] },
    },
  },
};
function load(path) {
  const mod = {};
  const js = ts.transpileModule(fs.readFileSync("src/" + path, "utf8"), {
    fileName: path,
    compilerOptions: {
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.CommonJS,
    },
  }).outputText;
  new Function("exports", "require", js)(mod, (k) => mocks[k] ?? require(k));
  return mod;
}
mocks["@/lib/daily"] = load("lib/daily.ts");
mocks["./daily"] = mocks["@/lib/daily"];
mocks["@/lib/worker-report"] = load("lib/worker-report.ts");
mocks["./worker-drafts"] = load("components/dashboard/worker-drafts.ts");
mocks["./worker-voice"] = { WorkerVoice: () => null };
mocks["./project-navigation"] = load("components/dashboard/project-navigation.tsx");
const { DailyForm } = load("components/dashboard/daily-form.tsx");
for (language of ["hi", "en"])
  for (const jobs of [
    [],
    [{ title: "Marble", projectId: "site", id: "1", sent: "" }],
  ]) {
    const html = render(
      React.createElement(DailyForm, {
        jobs,
        day: "2026-12-13",
        workerId: "worker",
        projects: [{ id: "site", name: "4 BHK" }],
        shifts: {},
      }),
    );
    assert(html.includes(language === "hi" ? "आज की रिपोर्ट" : "Daily report"));
    assert.equal(html.includes("Marble"), !!jobs.length);
  }
const { ContractorDashboardPage: page } = load(
  "components/dashboard/contractor-dashboard-page.tsx",
);
(async () => {
  assert.match(render(await page({})), /No urgent actions/);
  sites = [
    {
      id: "p",
      name: "4 BHK",
      status: "PLANNING",
      attendance: [],
      estimates: [],
      progressUpdates: [],
      laborAssignments: [],
      invoices: [],
      improvementRequests: [],
      workOrders: ["1", "2"].map((id) => ({
        id,
        title: "Marble",
        status: "OPEN",
        progressUpdates: [],
      })),
    },
  ];
  assert.match(render(await page({})), /Check matching work orders/);
  assert.match(render(await page({ projectId: "p" })), /Mark active/);
  assert.match(
    render(await page({ projectId: "p", view: "work-orders" })),
    /WO-2/,
  );
  const queriesBeforeEstimate = projectQueries;
  assert.match(render(await page({projectId:"p",view:"estimates"})),/Estimates for p/);
  assert.equal(projectQueries,queriesBeforeEstimate);
  console.log(
    "Hindi and English daily form, contractor overview and work order render checks passed",
  );
})();
