import {
  ProjectsOverviewPage,
  RefreshButton,
} from "@/components/dashboard/phase1-pages";

export default function UserProjectsPage() {
  return (
    <div className="space-y-3">
      <RefreshButton />
      <ProjectsOverviewPage />
    </div>
  );
}
