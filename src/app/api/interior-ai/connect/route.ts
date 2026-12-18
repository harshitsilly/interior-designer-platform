import { NextRequest, NextResponse } from "next/server";
import { randomBytes, createHash } from "node:crypto";
import { requireSessionUser, jsonError } from "@/app/api/_utils";
import { seal, unseal, keyCookie } from "@/lib/router-session";
const flow = "__Host-interior-flow";
const options = {
  secure: true,
  httpOnly: true,
  path: "/",
  sameSite: "lax" as const,
};
const home = "https://interior-designer-platform.vercel.app";
const back = (result: string) =>
  NextResponse.redirect(home + "/contractor/studio?connection=" + result, {
    status: 303,
    headers: { "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" },
  });
export async function POST(req: NextRequest) {
  const session = await requireSessionUser();
  if (!session.ok) return session.response;
  if (session.user.role !== "CONTRACTOR" || req.headers.get("origin") !== home)
    return jsonError("Connect from the main contractor site.", 403);
  if (req.nextUrl.searchParams.has("disconnect")) {
    const res = back("removed");
    for (const name of [keyCookie, flow])
      res.cookies.set(name, "", { ...options, maxAge: 0 });
    return res;
  }
  const verifier = randomBytes(48).toString("base64url");
  const nonce = randomBytes(24).toString("hex");
  const target = new URL("https://openrouter.ai/auth");
  target.search = new URLSearchParams({
    callback_url: home + "/api/interior-ai/connect",
    state: nonce,
    expiration: "30-days",
    code_challenge: createHash("sha256").update(verifier).digest("base64url"),
    code_challenge_method: "S256",
    key_label: "Interior Studio",
  }).toString();
  const res = NextResponse.redirect(target, 303);
  res.cookies.set(
    flow,
    seal(session.user.id, flow, nonce + "." + verifier, 600),
    { ...options, maxAge: 600 },
  );
  return res;
}
export async function GET(req: NextRequest) {
  const session = await requireSessionUser();
  if (!session.ok || session.user.role !== "CONTRACTOR") return back("failed");
  const data = unseal(session.user.id, flow, req.cookies.get(flow)?.value);
  const code = req.nextUrl.searchParams.get("code");
  const [nonce, verifier] = (data || "").split(".");
  if (!code || !verifier || nonce !== req.nextUrl.searchParams.get("state"))
    return back("failed");
  try {
    const r = await fetch("https://openrouter.ai/api/v1/auth/keys", {
      method: "POST",
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(15000),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code,
        code_verifier: verifier,
        code_challenge_method: "S256",
      }),
    });
    if (!r.ok) return back("failed");
    const { key } = await r.json();
    if (
      typeof key !== "string" ||
      !key.startsWith("sk-or-") ||
      key.length > 512
    )
      return back("failed");
    const res = back("ready");
    res.cookies.set(flow, "", { ...options, maxAge: 0 });
    res.cookies.set(
      keyCookie,
      seal(session.user.id, keyCookie, key, 86400 * 30),
      { ...options, maxAge: 86400 * 30 },
    );
    return res;
  } catch {
    return back("failed");
  }
}
