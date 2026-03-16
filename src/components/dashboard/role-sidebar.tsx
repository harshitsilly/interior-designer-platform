"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  type DashboardRole,
  DASHBOARD_NAV,
} from "@/components/dashboard/types";
import { cn } from "@/lib/utils";

type RoleSidebarProps = {
  role: DashboardRole;
};

export function RoleSidebar({ role }: RoleSidebarProps) {
  const pathname = usePathname();
  const items = DASHBOARD_NAV[role];

  return (
    <aside className="w-full rounded-lg border border-neutral-200 bg-white p-3 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 md:w-64">
      <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
        {role} Dashboard
      </p>
      <nav className="space-y-1">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "block rounded-md px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                  : "text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
