"use client";

import { type ReactNode } from "react";
import { signOut } from "next-auth/react";
import { useLanguage } from "./language-context";
import { Button } from "@/components/ui/button";

type WorkerLayoutProps = {
  children: ReactNode;
};

export function WorkerLayout({ children }: WorkerLayoutProps) {
  const { language, setLanguage } = useLanguage();

  async function handleLogout() {
    if(!confirm(language==="hi"?"लॉग आउट करें?":"Sign out?"))return;
    await signOut({ callbackUrl: "/" });
  }

  return (
    <div lang={language} className="in-worker flex min-h-screen flex-col bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white px-4 py-3 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={() => setLanguage(language === "en" ? "hi" : "en")}
            className="min-h-12 rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
          >
            {language === "en" ? "हिंदी" : "English"}
          </button>
          <Button
            variant="ghost"
            size="sm"
            aria-label={language==="hi"?"लॉग आउट":"Sign out"} onClick={handleLogout}
            className="text-gray-600 hover:text-gray-900"
          >
            <svg
              className="h-5 w-5"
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
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-6">{children}</main>
    </div>
  );
}
