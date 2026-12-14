import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { prisma } from "./prisma";
export const key = "interior-office";
export function officeAuth() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: {
        persistSession: false,
        detectSessionInUrl: false,
        autoRefreshToken: false,
      },
    },
  ).auth;
}
export async function allowed(email: string) {
  const rows = await prisma.$queryRaw<
    { email: string }[]
  >`SELECT email FROM interior_ops.owners WHERE email=${email}`;
  return rows.length === 1;
}
export async function operator(access?: string) {
  const token = access || (await cookies()).get(key)?.value;
  if (!token) return null;
  const {
    data: { user },
  } = await officeAuth().getUser(token);
  if (!user?.email_confirmed_at || !user.email || user.is_anonymous)
    return null;
  const email = user.email.toLowerCase();
  return (await allowed(email)) ? email : null;
}
