import { type ReactNode } from "react";

import { RoleFrame } from "@/components/dashboard/role-frame";
import { LanguageProvider } from "@/components/dashboard/language-context";
import { WorkerLayout } from "@/components/dashboard/worker-layout";
import { requireDashboardSession } from "@/lib/dashboard-auth";

export default async function LaborLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireDashboardSession(["LABOR"]);
  return (
    <RoleFrame role="LABOR">
      <LanguageProvider>
        <WorkerLayout>{children}</WorkerLayout>
      </LanguageProvider>
    </RoleFrame>
  );
}
