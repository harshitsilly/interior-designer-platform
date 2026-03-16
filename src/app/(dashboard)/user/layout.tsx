import { type ReactNode } from "react";

import { RoleFrame } from "@/components/dashboard/role-frame";
import { requireDashboardSession } from "@/lib/dashboard-auth";

export default async function UserLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireDashboardSession(["USER"]);
  return <RoleFrame role="USER">{children}</RoleFrame>;
}
