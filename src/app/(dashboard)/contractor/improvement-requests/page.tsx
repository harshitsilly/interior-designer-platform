import {
  ImprovementRequestsPage,
  RefreshButton,
} from "@/components/dashboard/phase1-pages";

export default function ContractorImprovementRequestsPage() {
  return (
    <div className="space-y-3">
      <RefreshButton />
      <ImprovementRequestsPage canCreate canEdit />
    </div>
  );
}
