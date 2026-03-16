import {
  EstimatesPage,
  RefreshButton,
} from "@/components/dashboard/phase1-pages";

export default function UserEstimatesPage() {
  return (
    <div className="space-y-3">
      <RefreshButton />
      <EstimatesPage canMutate={false} />
    </div>
  );
}
