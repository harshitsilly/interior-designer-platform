import { ProjectDashboardPage } from "@/components/dashboard/project-dashboard-page";
import { RefreshButton } from "@/components/dashboard/phase1-pages";

export default async function UserProjectDashboardPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;

  return (
    <div className="space-y-3">
      <RefreshButton />
      <ProjectDashboardPage
        projectId={projectId}
        canMutate={false}
        dashboardBasePath="/user"
        section="project-dashboard"
      />
    </div>
  );
}
