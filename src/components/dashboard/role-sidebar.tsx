"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

import {
  type DashboardRole,
  DASHBOARD_NAV,
} from "@/components/dashboard/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type RoleSidebarProps = {
  role: DashboardRole;
};

export function RoleSidebar({ role }: RoleSidebarProps) {
  const pathname = usePathname();
  const items = DASHBOARD_NAV[role];

  async function handleLogout() {
    await signOut({ callbackUrl: "/" });
  }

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
      <div className="mt-4 border-t border-neutral-200 pt-4 dark:border-neutral-800">
        <Button
          variant="ghost"
          className="w-full justify-start text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
          onClick={handleLogout}
        >
          <svg
            className="mr-2 h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            />
          </svg>
          Sign out
        </Button>
      </div>
    </aside>
  );
}
