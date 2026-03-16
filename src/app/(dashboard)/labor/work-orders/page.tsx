import {
  RefreshButton,
  WorkOrdersPage,
} from "@/components/dashboard/phase1-pages";

export default function LaborWorkOrdersPage() {
  return (
    <div className="space-y-3">
      <RefreshButton />
      <WorkOrdersPage canMutate={false} voiceReadOnly />
    </div>
  );
}
