import { QuotePage } from "@/components/dashboard/quote-page";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ create?: string }>;
}) {
  return <QuotePage owner create={(await searchParams).create === "1"} />;
}
