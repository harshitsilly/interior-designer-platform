import { redirect } from "next/navigation";

import { requireDashboardSession, roleHomePath } from "@/lib/dashboard-auth";

export default async function DashboardEntryPage() {
  const session = await requireDashboardSession();
  redirect(roleHomePath(session.user.role));
}
