import {
  ProgressUpdatesPage,
  RefreshButton,
} from "@/components/dashboard/phase1-pages";

export default function ContractorProgressUpdatesPage() {
  return (
    <div className="space-y-3">
      <RefreshButton />
      <ProgressUpdatesPage canCreate />
    </div>
  );
}
