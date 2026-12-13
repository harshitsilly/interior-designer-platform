import { ContractorDashboardPage } from "@/components/dashboard/contractor-dashboard-page";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ create?: string; quote?: string }>;
}) {
  const q = await searchParams;
  return (
    <ContractorDashboardPage
      view="work-orders"
      quote={q.quote}
      create={q.create === "1"}
    />
  );
}
