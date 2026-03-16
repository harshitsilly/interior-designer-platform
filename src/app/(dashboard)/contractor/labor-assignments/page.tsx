import {
  LaborAssignmentsPage,
  RefreshButton,
} from "@/components/dashboard/phase1-pages";

export default function ContractorLaborAssignmentsPage() {
  return (
    <div className="space-y-3">
      <RefreshButton />
      <LaborAssignmentsPage />
    </div>
  );
}
