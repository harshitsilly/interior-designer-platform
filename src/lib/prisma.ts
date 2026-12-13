import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function runtimeUrl(value: string | undefined) {
  if (!value || !process.env.VERCEL) return value;
  const url = new URL(value);
  if (url.hostname.endsWith(".pooler.supabase.com")) {
    // Serverless requests use Supavisor transaction pooling.
    // Keep the configured session URL for migrations and local tools.
    url.port = "6543";
    url.searchParams.set("pgbouncer", "true");
    url.searchParams.set("connection_limit", "1");
  }
  return url.toString();
}

export const prisma = globalForPrisma.prisma ??= new PrismaClient({
  datasourceUrl: runtimeUrl(process.env.DATABASE_URL),
  log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
});
