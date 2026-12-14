import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/app/(auth)/login";
import { getAuthSession } from "@/lib/auth";
import { roleHomePath } from "@/lib/dashboard-auth";

import { StudioBrand } from "@/components/dashboard/studio-brand";

export default async function AuthLandingPage({
  searchParams,
}: {
  searchParams: Promise<{
    signin?: string;
    registered?: string;
    joined?: string;
  }>;
}) {
  const { signin, registered, joined } = await searchParams;
  const session = await getAuthSession();
  if (session?.user?.id && session.user.role && signin !== "1") {
    redirect(roleHomePath(session.user.role));
  }
  return (
    <main className="grid min-h-screen bg-stone-50 text-emerald-950 md:grid-cols-[minmax(290px,0.8fr)_1.2fr]">
      <aside className="flex flex-col justify-between gap-9 bg-emerald-950 px-6 py-8 text-white md:p-12">
        <StudioBrand />
        <div className="hidden max-w-md md:block md:pb-12">
          <h1 className="font-serif text-4xl leading-[1.08] md:text-6xl">
            Interior projects, from plan to handover
          </h1>
          <p className="mt-4 text-emerald-100">
            Design rooms, prepare estimates, and follow daily site updates from
            one workspace.
          </p>
        </div>
      </aside>
      <section className="mx-auto flex w-full max-w-xl flex-col justify-center px-5 py-8 md:px-10">
        {(registered || joined) && (
          <p className="mb-4 font-medium">
            {registered
              ? "Workspace created. Sign in as Contractor."
              : "Project joined. Choose your invited role to sign in."}
          </p>
        )}
        <LoginForm />
        <Link
          href="/signup"
          className="mt-5 text-center w-full max-w-md rounded-xl bg-emerald-900 text-white p-3"
        >
          Explore plans &amp; start a free trial
        </Link>
        <Link
          href="/backoffice"
          className="mt-5 text-center max-w-md text-sm underline"
        >
          Platform administration
        </Link>
      </section>
    </main>
  );
}
