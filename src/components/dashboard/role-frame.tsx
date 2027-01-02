import { ContractorShell } from "./contractor-shell";
import { type ReactNode } from "react";

import { RoleSidebar } from "@/components/dashboard/role-sidebar";
import { type DashboardRole } from "@/components/dashboard/types";

type RoleFrameProps = {
  role: DashboardRole;
  children: ReactNode;
};

export function RoleFrame({ role, children }: RoleFrameProps) {
  if (role === "CONTRACTOR")
    return <ContractorShell>{children}</ContractorShell>;
  // For labor users, don't show the sidebar/dashboard
  if (role === "LABOR") {
    return <>{children}</>;
  }

  return (
    <main className="in-client min-h-screen bg-neutral-50 p-4 dark:bg-neutral-950 md:p-6">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 md:flex-row md:gap-6">
        <details className="md:hidden">
          <summary className="cursor-pointer p-2 font-medium">Menu</summary>
          <RoleSidebar role={role} />
        </details>
        <div className="hidden md:block">
          <RoleSidebar role={role} />
        </div>
        <section className="min-w-0 flex-1 space-y-4">{children}</section>
      </div>
    </main>
  );
}
