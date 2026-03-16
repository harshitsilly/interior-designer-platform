import {
  ProgressUpdatesPage,
  RefreshButton,
} from "@/components/dashboard/phase1-pages";

export default function LaborProgressUpdatesPage() {
  return (
    <div className="space-y-3">
      <RefreshButton />
      <ProgressUpdatesPage canCreate />
    </div>
  );
}
