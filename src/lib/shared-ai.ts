import { prisma } from "@/lib/prisma";
import { unseal } from "@/lib/router-session";
export const sharedIdentity = "interior-platform";
export const sharedKeyName = "openrouter-server";
const minuteCap = 20;
export async function freeAllowance(key?: string | null) {
  if (!key) return null;
  try {
    const response = await fetch("https://openrouter.ai/api/v1/key", {
      headers: { Authorization: "Bearer " + key },
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(2400),
    });
    if (!response.ok) return null;
    const usage = (await response.json()).data?.free_model_daily_requests;
    if (
      !Number.isSafeInteger(usage?.limit) ||
      !Number.isSafeInteger(usage?.remaining)
    )
      return null;
    return { limit: Number(usage.limit), remaining: Number(usage.remaining) };
  } catch {
    return null;
  }
}
export async function sharedKey() {
  const env = process.env.OPENROUTER_API_KEY?.trim();
  if (env) return env;
  const [config] = await prisma.$queryRaw<
    { encrypted_key: string }[]
  >`SELECT encrypted_key FROM interior_ops.ai_configuration WHERE singleton=true`;
  return unseal(sharedIdentity, sharedKeyName, config?.encrypted_key);
}
export async function usage(owner?: string) {
  const [r] = await prisma.$queryRaw<
    { total: number; mine: number }[]
  >`SELECT count(*)::int total,count(*) filter(where owner_id=${owner || ""})::int mine FROM interior_ops.ai_attempts WHERE attempted_at>now()-interval '24 hours'`;
  return r;
}
import { isPlan, quotaIssue } from "./plans";
import type { Prisma } from "@prisma/client";

export async function monthUsage(
  owner: string,
  db: Pick<Prisma.TransactionClient, "$queryRaw"> = prisma,
) {
  const [counts] = await db.$queryRaw<{ bill: number; layout: number }[]>`SELECT
 count(*) filter(where kind='bill')::int bill, count(*) filter(where kind='layout')::int layout
 FROM interior_ops.ai_attempts WHERE owner_id=${owner} AND NOT paid_fallback
 AND attempted_at >= (date_trunc('month',now() at time zone 'Asia/Kolkata') at time zone 'Asia/Kolkata')
 AND quota_status in ('pending','complete')
 AND (quota_status='complete' OR attempted_at>now()-interval '5 minutes')`;
  return counts;
}

async function reserveAI(
  owner: string,
  kind: "bill" | "layout",
  media: boolean,
) {
  return prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT 1 AS locked FROM pg_advisory_xact_lock(481529376)`;
    const [w] = await tx.$queryRaw<
      { plan: string; status: string; valid_until: Date | null }[]
    >`SELECT plan,status,valid_until FROM interior_ops.workspaces WHERE owner_id=${owner}`;
    if (
      !w ||
      !isPlan(w.plan) ||
      !["trial", "active", "legacy"].includes(w.status) ||
      (w.valid_until && w.valid_until.getTime() <= Date.now())
    )
      return {
        error: "Your workspace needs an active plan or trial.",
        status: 403,
      };
    const issue = quotaIssue(
      w.plan,
      kind,
      media,
      (await monthUsage(owner, tx))[kind],
    );
    if (issue)
      return {
        error: issue,
        status:
          w.plan === "starter" || (media && w.plan !== "studio") ? 403 : 429,
      };
    const [r] = await tx.$queryRaw<
      { recent: number }[]
    >`SELECT count(*)::int recent FROM interior_ops.ai_attempts WHERE attempted_at>now()-interval '1 minute'`;
    if (r.recent >= minuteCap)
      return {
        error: "AI is busy. Please wait a minute and retry.",
        status: 429,
      };
    const [row] = await tx.$queryRaw<
      { id: string }[]
    >`INSERT INTO interior_ops.ai_attempts(owner_id,kind,quota_status) VALUES(${owner},${kind},'pending') RETURNING id::text`;
    return { id: row.id };
  });
}

// Reserve before calling a provider. Failed calls release immediately and abandoned calls time out.
export async function withAIQuota(
  owner: string,
  kind: "bill" | "layout",
  media: boolean,
  work: () => Promise<Response>,
) {
  const claim = await reserveAI(owner, kind, media);
  if (!claim.id)
    return Response.json({ error: claim.error }, { status: claim.status });
  let ok = false;
  try {
    const response = await work();
    ok = response.ok;
    return response;
  } finally {
    await prisma.$executeRaw`UPDATE interior_ops.ai_attempts SET quota_status=${ok ? "complete" : "failed"} WHERE id=${claim.id}::uuid`;
  }
}

/** Keep the initial paid trial bounded across all workspaces and routes. */
export async function reservePaidAI(owner: string, kind: "bill" | "layout") {
  return prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT 1 AS locked FROM pg_advisory_xact_lock(481529376)`;
    const [r] = await tx.$queryRaw<
      { daily: number; monthly: number }[]
    >`SELECT count(*) FILTER (WHERE attempted_at>now()-interval '24 hours')::int daily,count(*)::int monthly FROM interior_ops.ai_attempts WHERE paid_fallback AND attempted_at>now()-interval '30 days'`;
    if (r.daily >= 25 || r.monthly >= 300) return false;
    await tx.$executeRaw`INSERT INTO interior_ops.ai_attempts(owner_id,kind,paid_fallback) VALUES(${owner},${kind},true)`;
    return true;
  });
}
