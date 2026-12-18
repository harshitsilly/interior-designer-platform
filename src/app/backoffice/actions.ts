"use server";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { z } from "zod";
import { operator, allowed, officeAuth, key } from "@/lib/office";
import { prisma } from "@/lib/prisma";
import { limits } from "@/lib/workspace";
import { seal } from "@/lib/router-session";
import { sharedIdentity, sharedKeyName } from "@/lib/shared-ai";
import { revalidatePath } from "next/cache";
function notice(s: string): never {
  redirect("/backoffice?message=" + encodeURIComponent(s));
}
export async function sendLink(f: FormData) {
  const email = z.string().trim().toLowerCase().email().parse(f.get("email"));
  if (await allowed(email)) {
    const origin = process.env.NEXTAUTH_URL;
    if (!origin) notice("Configure NEXTAUTH_URL first.");
    const { error } = await officeAuth().signInWithOtp({
      email,
      options: { emailRedirectTo: new URL("/backoffice", origin).href },
    });
    if (error)
      notice(
        "Could not send a link. Check Supabase email delivery and rate limits.",
      );
  }
  notice(
    "If this address is authorised, check your inbox for the sign-in link.",
  );
}
export async function verifyAccess(token: string) {
  if (!token || token.length > 8192 || !(await operator(token))) return false;
  (await cookies()).set(key, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 300,
    path: "/backoffice",
  });
  return true;
}
export async function exitOffice() {
  (await cookies()).delete({ name: key, path: "/backoffice" });
  redirect("/backoffice");
}
export async function manage(f: FormData) {
  const actor = await operator();
  if (!actor) notice("Sign in again.");
  const { id, plan, action, reference } = z
    .object({
      id: z.string().min(1),
      plan: z.enum(["starter", "pro", "studio"]),
      action: z.enum(["extend", "suspend", "restore", "activate"]),
      reference: z.string().trim().max(100),
    })
    .parse(Object.fromEntries(f));
  if (action === "activate" && !reference)
    notice("Enter the payment or approval reference.");
  const result = await prisma.$transaction(async (tx) => {
    const [row] = await tx.$queryRaw<
      { status: string }[]
    >`SELECT status FROM interior_ops.workspaces WHERE owner_id=${id} FOR UPDATE`;
    if (!row) return "Workspace unavailable.";
    if (action === "activate") {
      if (
        (await tx.project.count({
          where: { contractorId: id, status: "ACTIVE" },
        })) > limits[plan]
      )
        return "Reduce active sites before changing plans.";
      await tx.$executeRaw`UPDATE interior_ops.workspaces SET status='active',plan=${plan},requested=NULL,valid_until=(CASE WHEN status='active' THEN greatest(now(),valid_until) ELSE now() END)+interval '1 month' WHERE owner_id=${id}`;
    } else if (action === "extend") {
      if (row.status !== "trial") return "Only trials can be extended.";
      await tx.$executeRaw`UPDATE interior_ops.workspaces SET valid_until=greatest(now(),valid_until)+interval '7 days' WHERE owner_id=${id}`;
    } else if (action === "suspend") {
      if (row.status === "suspended") return "Already suspended.";
      await tx.$executeRaw`UPDATE interior_ops.workspaces SET status='suspended' WHERE owner_id=${id}`;
    } else {
      if (row.status !== "suspended") return "Account is not suspended.";
      await tx.$executeRaw`UPDATE interior_ops.workspaces SET status=coalesce((SELECT split_part(details,'|',1) FROM interior_ops.history WHERE owner_id=${id} AND action='suspend' ORDER BY id DESC LIMIT 1),'trial') WHERE owner_id=${id}`;
    }
    await tx.$executeRaw`INSERT INTO interior_ops.history(actor,owner_id,action,details) VALUES (${actor},${id},${action},${[row.status, plan, reference].join("|")})`;
    return "Updated workspace.";
  });
  notice(result);
}

export async function configureAI(f: FormData) {
  const actor = await operator();
  if (!actor) notice("Sign in again before changing AI settings.");
  if (process.env.OPENROUTER_API_KEY)
    notice("The Vercel environment key takes precedence. Manage it in Vercel.");
  if (f.get("action") === "disable") {
    await prisma.$executeRaw`DELETE FROM interior_ops.ai_configuration WHERE singleton=true`;
    revalidatePath("/contractor/studio");
    notice(
      "Shared AI disabled. Revoke the old key in OpenRouter if no longer needed.",
    );
  }
  const raw = String(f.get("api_key") || "").trim();
  if (!/^sk-or-[A-Za-z0-9_-]{15,240}$/.test(raw))
    notice("Enter a valid OpenRouter API key.");
  try {
    const r = await fetch("https://openrouter.ai/api/v1/key", {
      headers: { Authorization: "Bearer " + raw },
      method: "GET",
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(10000),
    });
    if (!r.ok) throw Error("Validation failed");
  } catch {
    notice(
      "Could not validate key. Check OpenRouter and try again. No change saved.",
    );
  }
  const encrypted = seal(sharedIdentity, sharedKeyName, raw, 86400 * 365);
  await prisma.$executeRaw`INSERT INTO interior_ops.ai_configuration(singleton,encrypted_key) VALUES(true,${encrypted}) ON CONFLICT(singleton) DO UPDATE SET encrypted_key=excluded.encrypted_key,updated_at=now()`;
  revalidatePath("/contractor/studio");
  notice(
    "Shared AI key saved. Contractors can now use AI without connecting individual accounts.",
  );
}
export async function addSociety(f: FormData) {
  const actor = await operator();
  if (!actor) notice("Sign in again.");
  const parsed = z
    .object({
      name: z.string().trim().min(1).max(120),
      city: z.enum([
        "Noida",
        "Greater Noida West",
        "Greater Noida",
        "Ghaziabad",
        "Gurugram",
        "Faridabad",
        "Delhi",
        "Other NCR",
      ]),
      locality: z.string().trim().min(1).max(120),
      source: z
        .string()
        .trim()
        .max(1000)
        .url()
        .refine((x) => x.startsWith("https://")),
    })
    .safeParse(Object.fromEntries(f));
  if (!parsed.success)
    notice("Enter a society name, city, locality and HTTPS source.");
  const { name, city, locality, source } = parsed.data;
  const count =
    await prisma.$executeRaw`INSERT INTO interior_ops.societies(name,city,locality,source) VALUES(${name},${city},${locality},${source}) ON CONFLICT DO NOTHING`;
  notice(
    count ? "Society added to the directory." : "This society already exists.",
  );
}
