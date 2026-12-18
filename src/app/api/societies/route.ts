import { NextRequest } from "next/server";
import { requireSessionUser, jsonOk, jsonError } from "@/app/api/_utils";
import { prisma } from "@/lib/prisma";
export async function GET(req: NextRequest) {
  const s = await requireSessionUser();
  if (!s.ok) return s.response;
  if (s.user.role !== "CONTRACTOR") return jsonError("Forbidden", 403);
  const q = (req.nextUrl.searchParams.get("q") || "")
    .trim()
    .slice(0, 120)
    .toLowerCase();
  if (q.length < 2) return jsonOk({ items: [] });
  const words = q
    .replace(/[^\p{L}\p{N} ]/gu, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 8);
  if (!words.length) return jsonOk({ items: [] });
  const items = await prisma.$queryRaw<
    { name: string; city: string; locality: string }[]
  >`SELECT name,city,locality FROM interior_ops.societies WHERE NOT EXISTS(SELECT 1 FROM unnest(${words}::text[]) token WHERE strpos(lower(name||' '||locality||' '||city||CASE WHEN city='Greater Noida West' THEN ' noida extension' WHEN city='Gurugram' THEN ' gurgaon' ELSE '' END),token)=0) ORDER BY CASE WHEN strpos(lower(name),${q})=1 THEN 0 ELSE 1 END,city,locality,name LIMIT 15`;
  return jsonOk({ items });
}
