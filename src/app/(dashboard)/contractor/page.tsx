import { ContractorDashboardPage } from "@/components/dashboard/contractor-dashboard-page";
import { RefreshButton } from "@/components/dashboard/phase1-pages";

export default async function ContractorIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  return (
    <div className="space-y-3">
      <RefreshButton />
      <ContractorDashboardPage view={(await searchParams).view} />
    </div>
  );
}
