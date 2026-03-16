import {
  ContractorControls,
  EstimatesPage,
  RefreshButton,
} from "@/components/dashboard/phase1-pages";

export default function ContractorEstimatesPage() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <RefreshButton />
      </div>
      <ContractorControls />
      <EstimatesPage canMutate />
    </div>
  );
}
