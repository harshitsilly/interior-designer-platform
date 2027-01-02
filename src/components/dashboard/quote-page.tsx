import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";
import { readQuote, visibility } from "@/lib/quote-server";
import { EstimateStudio } from "./estimate-studio";
import { ProjectNavigation } from "./project-navigation";
import { notFound } from "next/navigation";
export async function QuotePage({
  owner,
  projectId,
  quote,
  create,
}: {
  owner: boolean;
  projectId?: string;
  quote?: string;
  create?: boolean;
}) {
  const { user } = await requireDashboardSession([
    owner ? "CONTRACTOR" : "USER",
  ]);
  const [projects, rows] = await Promise.all([
    prisma.project.findMany({
      where: owner
        ? { contractorId: user.id, id: projectId }
        : { clientUserId: user.id },
      select: { id: true, name: true, status: true, description: true },
      orderBy: { name: "asc" },
    }),
    prisma.estimate.findMany({
      where: { ...visibility(user), projectId },
      orderBy: { updatedAt: "desc" },
    }),
  ]);
  const project = owner && projectId ? projects[0] : undefined;
  if (owner && projectId && !project) notFound();
  const studio = (
    <EstimateStudio
      owner={owner}
      create={create}
      projects={projects.map(({id,name,description})=>({
        id,name, bedrooms: owner ? (/(?:^Flat type:\s*)([234])\s*BHK\b/im.exec(description||"") || /\b([234])\s*BHK\b/i.exec(name))?.[1] : undefined
      }))}
      key={quote || projectId}
      initial={rows
        .sort((a, b) => Number(b.id === quote) - Number(a.id === quote))
        .map(readQuote)}
    />
  );
  return project ? <div className="cs-page"><ProjectNavigation project={project} view="estimates" />{studio}</div> : studio;
}
