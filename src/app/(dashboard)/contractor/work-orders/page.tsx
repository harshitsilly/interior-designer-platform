import {
  ContractorControls,
  RefreshButton,
  WorkOrdersPage,
} from "@/components/dashboard/phase1-pages";

export default function ContractorWorkOrdersPage() {
  return (
    <div className="space-y-3">
      <RefreshButton />
      <ContractorControls />
      <WorkOrdersPage canMutate voiceReadOnly={false} />
    </div>
  );
}
