import { redirect } from "next/navigation";
import { StudioOverview } from "@/components/dashboard/studio-overview";
export default async function Page({ searchParams }: { searchParams: Promise<{tool?:string}> }) {
  if ((await searchParams).tool === "diary") redirect("/contractor/diaries");
  return <StudioOverview />;
}
