import { WorkerWorkOrderDetail } from "@/components/dashboard/worker-work-order-detail";

export default async function LaborWorkOrderDetailPage({
  params,
}: {
  params: Promise<{ workOrderId: string }>;
}) {
  const { workOrderId } = await params;
  return <WorkerWorkOrderDetail workOrderId={workOrderId} />;
}
