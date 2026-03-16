import {
  ContractorControls,
  InvoicesPage,
  RefreshButton,
} from "@/components/dashboard/phase1-pages";

export default function ContractorInvoicesPage() {
  return (
    <div className="space-y-3">
      <RefreshButton />
      <ContractorControls />
      <InvoicesPage canMutate />
    </div>
  );
}
