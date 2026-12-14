const assert = require("node:assert/strict");
const ts = require("typescript");
const fs = require("node:fs");

function load(path, mocks = {}) {
  const exports = {};
  const source = ts.transpileModule(fs.readFileSync(path, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  new Function("exports", "require", source)(
    exports,
    (name) => mocks[name] ?? require(name),
  );
  return exports;
}

const engine = load("src/lib/survey-ai.ts");
let session = null;
let calls = 0;
global.fetch = async (url, options) => {
  calls++;
  const body = JSON.parse(options.body);
  if (url.endsWith("/transcription-model")) {
    assert.equal(options.headers["ai-model-id"], "openai/gpt-transcribe");
    return Response.json({ text: "  Sink under the north window. " });
  }
  if (calls === 1) {
    assert.equal(body.model, "openai/gpt-4.1-mini");
    assert.equal(body.max_tokens, 1200);
  } else {
    assert.equal(body.model, "openai/gpt-6.1-sol");
    assert.equal(body.reasoning_effort, "low");
    assert.equal(body.max_completion_tokens, 3000);
    assert.equal(body.max_tokens, undefined);
  }
  assert.equal(body.response_format.type, "json_schema");
  assert.equal(body.messages[1].content[1].type, "image_url");
  const content = JSON.stringify({
    summary: "Sink along the window wall.",
    verify: ["Verify the waste pipe location."],
    placements: [
      { type: "sink", x: 1100, y: 0, rotate: false },
      { type: "drawers", x: 1400, y: 0, rotate: false },
      { type: "pantry", x: 3500, y: 0, rotate: false },
      { type: "fridge", x: 0, y: 900, rotate: true },
    ],
  });
  return Response.json({
    choices: [{ message: { content } }],
    usage: { prompt_tokens: 500, completion_tokens: 150 },
  });
};

process.env.AI_GATEWAY_API_KEY = "test-token";
const { POST } = load("src/app/api/survey-ai/route.ts", {
  "next-auth": { getServerSession: async () => session },
  "@/lib/auth": { authOptions: {} },
  "@/lib/survey-ai": engine,
});
const brief = {
  room: "kitchen",
  width: 3800,
  depth: 2900,
  brief: "Sink under window",
  refs: ["data:image/jpeg;base64,AAAA"],
  verified: true,
  consent: true,
};
const draft = { action: "draft", data: brief };
const request = (body) =>
  new Request("http://example.test/api/survey-ai", {
    method: "POST",
    body: JSON.stringify(body),
  });

(async () => {
  assert.equal((await POST(request(draft))).status, 401);
  session = { user: { id: "worker", role: "LABOR" } };
  assert.equal((await POST(request(draft))).status, 403);
  session = { user: { id: "contractor", role: "CONTRACTOR" } };
  assert.equal(
    (
      await POST(
        request({ action: "draft", data: { ...brief, consent: false } }),
      )
    ).status,
    400,
  );
  assert.equal(
    (
      await POST(
        request({ action: "draft", data: { ...brief, verified: false } }),
      )
    ).status,
    400,
  );
  assert.equal(calls, 0);

  const result = await POST(request(draft));
  assert.equal(result.status, 200);
  const { layout, verify, usage } = await result.json();
  assert.equal(layout.width, 3800);
  assert.equal(layout.depth, 2900);
  assert.deepEqual(
    layout.items.map((item) => item.type),
    ["sink", "fridge"],
  );
  assert.equal(layout.items[1].w, 700);
  assert.match(verify.at(-1), /Drawer base, Tall pantry/);
  assert.equal(usage.inputTokens, 500);
  assert.equal((await POST(request({ ...draft, model: "unknown" }))).status, 400);
  assert.equal(calls, 1);
  const sol = await POST(request({ ...draft, model: "sol" }));
  assert.equal(sol.status, 200);
  assert.equal((await sol.json()).model, "openai/gpt-6.1-sol");

  const voice = await POST(
    request({
      action: "transcribe",
      data: { consent: true, mediaType: "audio/webm", audio: "AAAA" },
    }),
  );
  assert.equal(voice.status, 200);
  assert.equal((await voice.json()).text, "Sink under the north window.");
  console.log(
    "AI request permissions, input consent, transcript and measured layout validation passed",
  );
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
