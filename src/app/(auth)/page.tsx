import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/app/(auth)/login";
import { getAuthSession } from "@/lib/auth";
import { roleHomePath } from "@/lib/dashboard-auth";

export default async function AuthLandingPage() {
  const session = await getAuthSession();
  if (session?.user?.id && session.user.role) {
    redirect(roleHomePath(session.user.role));
  }
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-center text-2xl font-semibold tracking-tight">
        Interior Designer Platform
      </h1>
      <LoginForm />
      <Link className="underline underline-offset-4" href="/estimate-demo">
        Try a sample 4 BHK estimate
      </Link>
    </main>
  );
}
