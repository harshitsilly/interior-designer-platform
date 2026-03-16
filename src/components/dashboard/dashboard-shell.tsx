import { type ReactNode } from "react";

import { RoleSidebar } from "@/components/dashboard/role-sidebar";
import { type DashboardRole } from "@/components/dashboard/types";

type DashboardShellProps = {
  role: DashboardRole;
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function DashboardShell({
  role,
  title,
  subtitle,
  children,
}: DashboardShellProps) {
  return (
    <main className="min-h-screen bg-neutral-50 p-4 dark:bg-neutral-950 md:p-6">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 md:flex-row md:gap-6">
        <RoleSidebar role={role} />
        <section className="flex-1 space-y-4">
          <header className="rounded-lg border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
            <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
            {subtitle ? (
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                {subtitle}
              </p>
            ) : null}
          </header>
          {children}
        </section>
      </div>
    </main>
  );
}
