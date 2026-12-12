import { ContractorDashboardPage } from "@/components/dashboard/contractor-dashboard-page";
import { RefreshButton } from "@/components/dashboard/phase1-pages";

export default function ContractorIndexPage() {
  return (
    <div className="space-y-3">
      <RefreshButton />
      <ContractorDashboardPage />
    </div>
  );
}
