import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";
import { readQuote, visibility } from "@/lib/quote-server";
import { EstimateStudio } from "./estimate-studio";
export async function QuotePage({ owner }: { owner: boolean }) {
  const { user } = await requireDashboardSession([
    owner ? "CONTRACTOR" : "USER",
  ]);
  const [projects, rows] = await Promise.all([
    prisma.project.findMany({
      where: owner ? { contractorId: user.id } : { clientUserId: user.id },
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
    prisma.estimate.findMany({
      where: visibility(user),
      orderBy: { updatedAt: "desc" },
    }),
  ]);
  return (
    <EstimateStudio
      owner={owner}
      projects={projects}
      initial={rows.map(readQuote)}
    />
  );
}
