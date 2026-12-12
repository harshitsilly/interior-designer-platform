import {
  ProgressUpdatesPage,
  RefreshButton,
} from "@/components/dashboard/phase1-pages";

export default function UserProgressUpdatesPage() {
  return (
    <div className="space-y-3">
      <RefreshButton />
      <ProgressUpdatesPage canCreate={false} />
    </div>
  );
}
