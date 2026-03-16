import { type ReactNode } from "react";

import { RoleFrame } from "@/components/dashboard/role-frame";
import { requireDashboardSession } from "@/lib/dashboard-auth";

export default async function LaborLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireDashboardSession(["LABOR"]);
  return <RoleFrame role="LABOR">{children}</RoleFrame>;
}
