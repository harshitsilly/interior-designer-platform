
import { redirect } from "next/navigation";
import { LoginForm } from "@/app/(auth)/login";
import { getAuthSession, stagingEnabled } from "@/lib/auth";
import { roleHomePath } from "@/lib/dashboard-auth";

import { StudioBrand } from "@/components/dashboard/studio-brand";

export default async function AuthLandingPage({ searchParams }: { searchParams: Promise<{ signin?: string }> }) {
  const { signin } = await searchParams;
  const session = await getAuthSession();
  if (session?.user?.id && session.user.role && signin !== "1") {
    redirect(roleHomePath(session.user.role));
  }
  return (
    <main className="grid min-h-screen grid-rows-[auto_1fr] md:grid-rows-1 bg-stone-50 text-emerald-950 md:grid-cols-[minmax(290px,0.8fr)_1.2fr]">
      <aside className="flex flex-col justify-between gap-9 bg-emerald-950 px-6 py-4 text-white md:p-12">
        <StudioBrand />
        <div className="hidden max-w-md md:block md:pb-12">
          <h1 className="font-serif text-4xl leading-[1.08] md:text-6xl">Interior projects, from plan to handover</h1>
          <p className="mt-4 text-emerald-100">Design rooms, prepare estimates, and follow daily site updates from one workspace.</p>
        </div>

      </aside>
      <section className="mx-auto flex w-full max-w-xl flex-col justify-center px-5 py-8 md:px-10">
        <LoginForm staging={stagingEnabled()} />
      </section>
    </main>
  );
}
