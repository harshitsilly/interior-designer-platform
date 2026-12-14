import Link from "next/link";
import { StudioBrand } from "@/components/dashboard/studio-brand";
import {
  Field,
  PlanPicker,
  Notice,
  Submit,
} from "@/components/workspace-controls";
import { signup } from "@/lib/account-actions";

export default async function SignUp({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; success?: string }>;
}) {
  const { error, success } = await searchParams;
  return (
    <main className="min-h-screen bg-[#f7f7f1] text-emerald-950 lg:grid lg:grid-cols-[minmax(320px,2fr)_3fr]">
      <aside className="flex flex-col gap-8 bg-[#103c34] p-6 text-white md:p-10 lg:justify-between lg:p-14">
        <StudioBrand />
        <div className="max-w-md space-y-4">
          <h1 className="font-serif text-4xl leading-tight md:text-5xl">
            Your design studio, from estimate to handover
          </h1>
          <p className="text-emerald-100">
            Bring your clients, site workers and project records into one
            workspace.
          </p>
        </div>
        <Link
          className="text-sm underline underline-offset-4"
          href="/?signin=1"
        >
          Already have an account? Sign in
        </Link>
      </aside>
      <section className="mx-auto w-full max-w-3xl px-5 py-8 md:p-10">
        <h2 className="font-serif text-3xl">
          Start your 14-day Professional trial
        </h2>
        <p className="mb-6 mt-2 text-sm text-stone-600">
          Choose the plan you want after your trial. No card required.
        </p>
        <form action={signup} className="space-y-6">
          <Notice error={error} success={success} />
          <PlanPicker />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              name="business"
              label="Studio or business name"
              autoComplete="organization"
            />
            <Field name="name" label="Your name" autoComplete="name" />
            <Field
              name="email"
              label="Email"
              type="email"
              autoComplete="email"
            />
            <Field
              name="phone"
              label="Mobile number"
              type="tel"
              autoComplete="tel"
              placeholder="10-digit number"
            />
            <div className="sm:col-span-2">
              <Field
                name="password"
                label="Create password (at least 10 characters)"
                type="password"
                autoComplete="new-password"
              />
            </div>
          </div>
          <Submit label="Create workspace" />
        </form>
      </section>
    </main>
  );
}
