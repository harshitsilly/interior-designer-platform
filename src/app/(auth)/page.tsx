import Link from "next/link";
import { redirect } from "next/navigation";

import { LoginForm } from "@/app/(auth)/login";
import { LogoutButton } from "@/app/(auth)/logout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAuthSession } from "@/lib/auth";
import { roleHomePath } from "@/lib/dashboard-auth";

export default async function AuthLandingPage() {
  const session = await getAuthSession();

  if (session?.user?.id && session.user.role) {
    redirect(roleHomePath(session.user.role));
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-4xl space-y-6">
        <h1 className="text-center text-2xl font-semibold tracking-tight">
          Interior Designer Platform
        </h1>

        <div className="grid gap-4 md:grid-cols-2">
          <LoginForm />

          <Card>
            <CardHeader>
              <CardTitle>Seeded test users</CardTitle>
              <CardDescription>
                Use deterministic credentials for role-based verification.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <p>
                  <strong>Contractor:</strong> contractor@local.dev /
                  Contractor123!
                </p>
                <p>
                  <strong>Labor:</strong> labor@local.dev / Labor123!
                </p>
                <p>
                  <strong>User:</strong> user@local.dev / User123!
                </p>
              </div>

              <div className="flex flex-wrap gap-3 text-sm">
                <Link
                  className="underline underline-offset-4"
                  href="/api/auth/session"
                >
                  NextAuth session JSON
                </Link>
                <Link
                  className="underline underline-offset-4"
                  href="/api/auth/session-diagnostics"
                >
                  Session diagnostics
                </Link>
              </div>

              <LogoutButton />
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
