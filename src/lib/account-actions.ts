"use server";
import { redirect } from "next/navigation";
import { randomBytes } from "node:crypto";
import { hash, compare } from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {requestIssue} from "./plans";
import { effective,type Workspace, digest, getInvite } from "@/lib/workspace";
import { requireDashboardSession } from "@/lib/dashboard-auth";
const tier = z.enum(["starter", "pro", "studio"]);
const email = z.string().trim().toLowerCase().email().max(254);
const name = z.string().trim().min(1).max(120);
const password = z
  .string()
  .min(10)
  .refine((s) => Buffer.byteLength(s) <= 72);
function fail(path: string, message: string): never {
  redirect(path + "?error=" + encodeURIComponent(message));
}
export async function signup(form: FormData) {
  const r = z
    .object({
      name,
      email,
      password,
      business: name,
      phone: z
        .string()
        .trim()
        .regex(/^(?:\+?91[ -]?)?[6-9]\d{9}$/),
      plan: tier,
    })
    .safeParse(Object.fromEntries(form));
  if (!r.success)
    fail(
      "/signup",
      "Check your details. Use a valid Indian mobile number and a password of 10–72 bytes.",
    );
  const d = r.data;
  try {
    const passwordHash = await hash(d.password, 12);
    await prisma.$transaction(async (tx) => {
      const u = await tx.user.create({
        data: {
          email: d.email,
          name: d.name,
          role: "CONTRACTOR",
          passwordHash,
        },
      });
      await tx.$executeRaw`INSERT INTO interior_ops.workspaces(owner_id,business,phone,plan,requested,status,valid_until) VALUES (${u.id},${d.business},${d.phone},'pro',${d.plan},'trial',now()+interval '14 days')`;
    });
  } catch {
    fail(
      "/signup",
      "Could not create this workspace. If you already registered, sign in instead.",
    );
  }
  redirect("/?signin=1&registered=1");
}
export async function requestPlan(form: FormData) {
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  const path="/contractor/subscription";
  const parsed=tier.safeParse(form.get("plan"));
  if(!parsed.success)fail(path,"Select a valid plan.");
  const plan=parsed.data;
  const error=await prisma.$transaction(async tx=>{
    const [w]=await tx.$queryRaw<Workspace[]>`SELECT owner_id id,business,phone,plan,requested,status,valid_until AS until FROM interior_ops.workspaces WHERE owner_id=${user.id} FOR UPDATE`;
    if(!w||form.get("current")!==w.plan||form.get("previous")!==(w.requested??""))return "Your plan details changed. Review them and try again.";
    const count=await tx.project.count({where:{contractorId:user.id,status:"ACTIVE"}});
    const issue=requestIssue(effective(w),plan,count);
    if(issue)return issue;
    await tx.$executeRaw`UPDATE interior_ops.workspaces SET requested=${plan} WHERE owner_id=${user.id}`;
  })
  if(error)fail(path,error)
  redirect(path+"?success=review")
}
export async function invite(form: FormData) {
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  const r = z
    .object({ email, role: z.enum(["USER", "LABOR"]), projectId: name })
    .safeParse(Object.fromEntries(form));
  const path = "/contractor/team";
  if (!r.success) fail(path, "Check the email and project.");
  const d = r.data,
    token = randomBytes(32).toString("hex");
  const count =
    await prisma.$executeRaw`INSERT INTO interior_ops.invites(digest,owner_id,project_id,email,role)
 SELECT ${digest(token)},w.owner_id,p.id,${d.email},${d.role} FROM "Project" p JOIN interior_ops.workspaces w ON w.owner_id=p."contractorId"
 WHERE w.owner_id=${user.id} AND p.id=${d.projectId} AND w.status<>'suspended' AND (${d.role}<>'USER' OR p."clientUserId" IS NULL)
 ON CONFLICT(project_id,email) DO UPDATE SET digest=excluded.digest,role=excluded.role,expires_at=excluded.expires_at,owner_id=excluded.owner_id`;
  if (!count)
    fail(path, "Check project access. A project can have one primary client.");
  redirect(path + "?token=" + token);
}
export async function acceptInvite(form: FormData) {
  const token = String(form.get("token") || "");
  const link = await getInvite(token);
  if (!link) redirect("/invite/invalid");
  const path = "/invite/" + token;
  const pw = String(form.get("password") || "");
  const existing = await prisma.user.findUnique({
    where: { email: link.email },
  });
  const n = name.safeParse(form.get("name"));
  if (
    existing
      ? existing.role !== link.role ||
        !existing.passwordHash ||
        !(await compare(pw, existing.passwordHash))
      : !n.success || !password.safeParse(pw).success
  )
    fail(
      path,
      "Check your details. Existing accounts must use their original role and password.",
    );
  const passwordHash = existing ? null : await hash(pw, 12);
  try {
    await prisma.$transaction(async (tx) => {
      const [i] = await tx.$queryRaw<
        { project_id: string; owner_id: string; role: "USER" | "LABOR" }[]
      >`DELETE FROM interior_ops.invites WHERE digest=${digest(token)} AND expires_at>now() AND email=${link.email} RETURNING project_id,owner_id,role`;
      if (!i || i.role !== link.role) throw Error();
      const u =
        existing ??
        (await tx.user.create({
          data: {
            name: n.data!,
            email: link.email,
            passwordHash,
            role: i.role,
          },
        }));
      const project = await tx.project.findFirst({
        where: { id: i.project_id, contractorId: i.owner_id },
      });
      if (!project) throw Error();
      if (i.role === "USER") {
        const c = await tx.project.updateMany({
          where: {
            id: project.id,
            clientUserId: null,
            contractorId: i.owner_id,
          },
          data: { clientUserId: u.id },
        });
        if (!c.count) throw Error();
      }
      await tx.projectMember.upsert({
        where: { projectId_userId: { projectId: project.id, userId: u.id } },
        create: { projectId: project.id, userId: u.id, role: i.role },
        update: {},
      });
    });
  } catch {
    fail(path, "Unable to join this project. Request a fresh invitation.");
  }
  redirect("/?signin=1&joined=1");
}
