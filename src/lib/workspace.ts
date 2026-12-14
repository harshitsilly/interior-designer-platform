import { prisma } from "@/lib/prisma";
import { createHash } from "node:crypto";
export const limits = { starter: 3, pro: 10, studio: 50 };
export type Workspace = {
  id: string;
  business: string;
  phone: string;
  plan: keyof typeof limits;
  requested: string | null;
  status: string;
  until: Date | null;
};
export function effective(w: Workspace) {
  return {
    ...w,
    limit: limits[w.plan],
    status:
      w.status !== "suspended" && w.until && w.until.getTime() <= Date.now()
        ? "expired"
        : w.status,
  };
}
export async function getWorkspace(id: string) {
  const [w] = await prisma.$queryRaw<
    Workspace[]
  >`SELECT owner_id id,business,phone,plan,requested,status,valid_until as until FROM interior_ops.workspaces WHERE owner_id=${id}`;
  if (!w) throw Error("Workspace unavailable");
  return effective(w);
}
export function digest(token: string) {
  return createHash("sha256").update(token).digest("hex");
}
export async function getInvite(token: string) {
  if (!/^[a-f0-9]{64}$/.test(token)) return null;
  const [r] = await prisma.$queryRaw<
    { email: string; role: string; project: string }[]
  >`SELECT i.email,i.role,p.name project FROM interior_ops.invites i JOIN "Project" p ON p.id=i.project_id AND p."contractorId"=i.owner_id JOIN interior_ops.workspaces w ON w.owner_id=i.owner_id WHERE digest=${digest(token)} AND expires_at>now() AND w.status<>'suspended'`;
  return r ?? null;
}
