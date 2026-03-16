import {
  InvoicesPage,
  RefreshButton,
} from "@/components/dashboard/phase1-pages";

export default function UserInvoicesPage() {
  return (
    <div className="space-y-3">
      <RefreshButton />
      <InvoicesPage canMutate={false} />
    </div>
  );
}
