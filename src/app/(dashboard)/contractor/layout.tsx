import { type ReactNode } from "react";

import { RoleFrame } from "@/components/dashboard/role-frame";
import { requireDashboardSession } from "@/lib/dashboard-auth";

export default async function ContractorLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireDashboardSession(["CONTRACTOR"]);
  return <RoleFrame role="CONTRACTOR">{children}</RoleFrame>;
}
