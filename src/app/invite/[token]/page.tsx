import Link from "next/link";
import { StudioBrand } from "@/components/dashboard/studio-brand";
import { Field, Notice, Submit } from "@/components/workspace-controls";
import { getInvite } from "@/lib/workspace";
import { acceptInvite } from "@/lib/account-actions";

export const dynamic = "force-dynamic";
export const metadata = {
  robots: { index: false, follow: false },
  referrer: "no-referrer" as const,
};

export default async function Invitation({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ error?: string; success?: string }>;
}) {
  const { token } = await params;
  const [{ error, success }, invitation] = await Promise.all([
    searchParams,
    getInvite(token),
  ]);
  return (
    <main className="min-h-screen bg-[#103c34] px-4 py-10 text-white">
      <div className="mx-auto max-w-md space-y-6">
        <StudioBrand />
        <section className="space-y-5 rounded-2xl bg-[#f7f7f1] p-6 text-emerald-950">
          <Notice error={error} success={success} />
          {invitation ? (
            <>
              <div>
                <p className="text-sm font-medium text-emerald-800">
                  {invitation.role === "LABOR" ? "Worker" : "Client"} invitation
                </p>
                <h1 className="mt-1 break-words font-serif text-3xl">
                  Join {invitation.project}
                </h1>
              </div>
              <form action={acceptInvite} className="space-y-4">
                <input type="hidden" name="token" value={token} />
                <p className="break-all text-sm">
                  Invited as <strong>{invitation.email}</strong>
                </p>
                <Field name="name" label="Your name" autoComplete="name" />
                <label className="block text-sm font-medium">
                  Password
                  <input
                    type="password"
                    required
                    name="password"
                    autoComplete="current-password"
                    className="mt-1 block min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3 text-base font-normal"
                  />
                </label>
                <p className="text-sm text-stone-600">
                  Already registered? Use your existing password. New users can
                  create one with at least 10 characters.
                </p>
                <Submit label="Join project" />
              </form>
            </>
          ) : (
            !success && (
              <p>
                This invitation has expired or has already been used. Ask your
                contractor for a new link.
              </p>
            )
          )}
          <Link
            href="/?signin=1"
            className="block text-sm underline underline-offset-4"
          >
            Go to sign in
          </Link>
        </section>
      </div>
    </main>
  );
}
