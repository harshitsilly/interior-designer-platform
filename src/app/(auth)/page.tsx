import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/app/(auth)/login";
import { getAuthSession } from "@/lib/auth";
import { roleHomePath } from "@/lib/dashboard-auth";
import { ClipboardList, HardHat, KeyRound } from "lucide-react";
import { StudioBrand } from "@/components/dashboard/studio-brand";

export default async function AuthLandingPage({ searchParams }: { searchParams: Promise<{ signin?: string }> }) {
  const { signin } = await searchParams;
  const session = await getAuthSession();
  if (session?.user?.id && session.user.role && signin !== "1") {
    redirect(roleHomePath(session.user.role));
  }
  return (
    <main className="grid min-h-screen bg-stone-50 text-emerald-950 md:grid-cols-[minmax(290px,0.8fr)_1.2fr]">
      <aside className="flex flex-col justify-between gap-9 bg-emerald-950 px-6 py-8 text-white md:p-12">
        <StudioBrand />
        <div className="max-w-md pb-2 md:pb-12">
          <h1 className="font-serif text-4xl leading-[1.08] md:text-6xl">Interior projects, from plan to handover</h1>
          <p className="mt-4 text-emerald-100">Design rooms, prepare estimates, and follow daily site updates from one workspace.</p>
        </div>
        <Link className="w-fit text-sm text-emerald-100 underline underline-offset-4" href="/estimate-demo">Explore a sample 4 BHK estimate</Link>
      </aside>
      <section className="mx-auto flex w-full max-w-xl flex-col justify-center px-5 py-8 md:px-10">
        <h2 className="font-serif text-3xl">Try the staging demo</h2>
        <p className="mt-2 text-stone-600">Choose a role to open a sample project in one click.</p>
        <div className="mt-5 grid gap-2">
          {([
            ["contractor","Contractor","Manage a plan and estimate",ClipboardList],
            ["labour","Labour / Worker","Check in and send a site update",HardHat],
            ["client","Client","Review the design and site progress",KeyRound],
          ] as const).map(([slug,label,description,Icon])=>(
            <Link key={slug} href={"/demo?role="+slug} className="group flex min-h-16 items-center gap-3 rounded-xl border border-emerald-900/15 bg-white px-4 py-2 hover:border-emerald-800 hover:bg-emerald-50">
              <Icon aria-hidden="true" size={20} />
              <span className="flex-1"><strong className="block">{label}</strong><small className="text-stone-600">{description}</small></span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
        <details className="mt-6 border-t border-emerald-900/15 pt-4" open={signin==="1"||undefined}>
          <summary className="cursor-pointer font-medium">Sign in to your project account</summary>
          <div className="mt-4"><LoginForm /></div>
        </details>
      </section>
    </main>
  );
}
