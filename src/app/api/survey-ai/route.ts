import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import {
  draftInput,
  measuredLayout,
  modelDraft,
  modelMessages,
} from "@/lib/survey-ai";

export const maxDuration = 45;
const gateway = "https://ai-gateway.vercel.sh";
const transcriptModel = "openai/gpt-transcribe";
const audioInput = z
  .object({
    consent: z.literal(true),
    audio: z
      .string()
      .min(1)
      .max(2000000)
      .regex(/^[A-Za-z0-9+/]+={0,2}$/),
    mediaType: z.enum(["audio/webm", "audio/mp4", "audio/ogg", "audio/wav"]),
  })
  .strict();
const reply = (error: string, status: number) =>
  Response.json({ error }, { status });
const attempts = new Map<string, { count: number; until: number }>();
function allow(account: string) {
  const now = Date.now();
  for (const [id, entry] of attempts) {
    if (entry.until <= now) attempts.delete(id);
  }
  const entry = attempts.get(account) ?? { count: 0, until: now + 60000 };
  if (entry.count >= 6) return false;
  entry.count++;
  attempts.set(account, entry);
  return true;
}
function headers(request: Request) {
  const key = process.env.AI_GATEWAY_API_KEY;
  const token =
    key ||
    (process.env.VERCEL === "1"
      ? request.headers.get("x-vercel-oidc-token")
      : process.env.VERCEL_OIDC_TOKEN);
  if (!token) return null;
  return {
    "Content-Type": "application/json",
    Authorization: "Bearer " + token,
    "ai-gateway-auth-method": key ? "api-key" : "oidc",
    "ai-gateway-protocol-version": "0.0.1",
  };
}
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id)
    return reply("Sign in with your contractor account to use AI.", 401);
  if (session.user.role !== "CONTRACTOR")
    return reply("AI draft generation is available to contractors.", 403);
  if (request.headers.get("sec-fetch-site") === "cross-site")
    return reply("Open the survey from this app.", 403);
  const auth = headers(request);
  if (!auth)
    return reply(
      "AI Gateway credentials are unavailable for this deployment.",
      503,
    );
  try {
    const text = await request.text();
    if (text.length > 2100000)
      return reply("Please use a shorter recording or smaller images.", 413);
    const body = JSON.parse(text);
    const input =
      body?.action === "transcribe" ? audioInput.safeParse(body.data) : null;
    if (input) {
      if (!input.success)
        return reply("A supported recording and consent are required.", 400);
      if (!allow(session.user.id))
        return reply("Too many requests. Try again in one minute.", 429);
      const resp = await fetch(gateway + "/v4/ai/transcription-model", {
        method: "POST",
        headers: {
          ...auth,
          "ai-transcription-model-specification-version": "4",
          "ai-model-id": transcriptModel,
        },
        body: JSON.stringify({
          audio: input.data.audio,
          mediaType: input.data.mediaType,
        }),
        signal: AbortSignal.timeout(30000),
      });
      if (!resp.ok) {
        console.error("Survey transcription gateway status", resp.status);
        return reply(
          "Transcription is unavailable. You can type the requirements and still generate a draft.",
          502,
        );
      }
      const result = z
        .object({ text: z.string().max(100000) })
        .parse(await resp.json());
      return Response.json({ text: result.text.trim().slice(0, 3000) });
    }
    const parsed = draftInput.safeParse(body?.data);
    const mode = z.enum(["mini", "sol"]).default("mini").safeParse(body?.model);
    if (!mode.success) return reply("Choose a supported draft model.", 400);
    const sol = mode.data === "sol";
    const layoutModel = sol ? "openai/gpt-6.1-sol" : "openai/gpt-4.1-mini";
    if (body?.action !== "draft" || !parsed.success)
      return reply(
        "Enter a brief and confirm the dimensions and AI sharing.",
        400,
      );
    if (!allow(session.user.id))
      return reply("Too many requests. Try again in one minute.", 429);

    const { $schema: _schema, ...schema } = z.toJSONSchema(modelDraft);
    const response = await fetch(gateway + "/v1/chat/completions", {
      method: "POST",
      headers: auth,
      signal: AbortSignal.timeout(32000),
      body: JSON.stringify({
        model: layoutModel,
        messages: modelMessages(parsed.data),
        ...(sol
          ? { reasoning_effort: "low", max_completion_tokens: 3000 }
          : { max_tokens: 1200 }),
        response_format: {
          type: "json_schema",
          json_schema: { name: "survey_layout", strict: true, schema },
        },
      }),
    });
    if (!response.ok) {
      console.error("Survey design gateway status", response.status);
      return reply(
        "AI layout service is temporarily unavailable. Your inputs are still here.",
        502,
      );
    }
    const output = await response.json();
    const plan = measuredLayout(
      parsed.data,
      modelDraft.parse(JSON.parse(output.choices[0].message.content)),
    );
    if (!plan)
      return reply(
        "The draft did not fit the measured room. Try a simpler brief or check the dimensions.",
        422,
      );
    return Response.json({
      ...plan,
      model: layoutModel,
      usage: {
        inputTokens: output.usage?.prompt_tokens,
        outputTokens: output.usage?.completion_tokens,
      },
    });
  } catch (error) {
    if (error instanceof SyntaxError)
      return reply(
        "The request or AI response was invalid. Please try again.",
        422,
      );
    if (error instanceof z.ZodError)
      return reply("The AI response could not be used. Please try again.", 422);
    return reply("AI could not finish this request. Try again.", 502);
  }
}
