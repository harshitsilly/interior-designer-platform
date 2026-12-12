import { notFound } from "next/navigation";

import { ProjectDashboardPage } from "@/components/dashboard/project-dashboard-page";
import {
  getProjectSectionFromSegment,
} from "@/components/dashboard/types";
import { RefreshButton } from "@/components/dashboard/phase1-pages";

export default async function ContractorProjectSectionPage({
  params,
}: {
  params: Promise<{ projectId: string; section: string }>;
}) {
  const { projectId, section } = await params;
  const resolvedSection = getProjectSectionFromSegment(section);

  if (!resolvedSection || resolvedSection === "project-dashboard") {
    notFound();
  }

  return (
    <div className="space-y-3">
      <RefreshButton />
      <ProjectDashboardPage
        projectId={projectId}
        canMutate
        dashboardBasePath="/contractor"
        section={resolvedSection}
      />
    </div>
  );
}
