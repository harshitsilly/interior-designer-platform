import { prisma } from "@/lib/prisma";
import { unseal } from "@/lib/router-session";
export const sharedIdentity = "interior-platform";
export const sharedKeyName = "openrouter-server";
export const caps = { starter: 5, pro: 10, studio: 20 } as const;
export const dailyCap = 45,
  minuteCap = 15;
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
export async function reserveAI(owner: string, kind: "bill" | "layout") {
  return prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT 1 AS locked FROM pg_advisory_xact_lock(481529376)`;
    const [w] = await tx.$queryRaw<
      { plan: keyof typeof caps; status: string; valid_until: Date | null }[]
    >`SELECT plan,status,valid_until FROM interior_ops.workspaces WHERE owner_id=${owner}`;
    if (
      !w ||
      !["trial", "active", "legacy"].includes(w.status) ||
      (w.valid_until && w.valid_until.getTime() <= Date.now())
    )
      return "Your workspace needs an active plan or trial.";
    const [r] = await tx.$queryRaw<
      { total: number; mine: number; recent: number }[]
    >`SELECT count(*)::int total,count(*) filter(where owner_id=${owner})::int mine,count(*) filter(where attempted_at>now()-interval '1 minute')::int recent FROM interior_ops.ai_attempts WHERE attempted_at>now()-interval '24 hours'`;
    if (r.mine >= (caps[w.plan] || 5))
      return "Your workspace's daily AI pilot limit is reached. Try tomorrow or use the manual tools.";
    if (r.total >= dailyCap || r.recent >= minuteCap)
      return "Shared free AI limit reached. Try later or use the manual tools.";
    await tx.$executeRaw`INSERT INTO interior_ops.ai_attempts(owner_id,kind) VALUES(${owner},${kind})`;
    return null;
  });
}
