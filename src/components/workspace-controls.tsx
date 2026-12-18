"use client";

import { useFormStatus } from "react-dom";
import { useState, useSyncExternalStore } from "react";
import { CheckCircle2, LoaderCircle, Copy, ArrowRight } from "lucide-react";

const plans = [
  ["starter", "Starter", "999", 3],
  ["pro", "Professional", "2,999", 10],
  ["studio", "AI Studio", "6,999", 50],
] as const;

export function PlanPicker({ selected = "pro" }: { selected?: string }) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-semibold">Choose a monthly plan</legend>
      <div className="grid gap-2 md:grid-cols-3">
        {plans.map(([id, label, price, projects]) => (
          <label key={id} className="relative block cursor-pointer">
            <input
              className="peer sr-only"
              type="radio"
              name="plan"
              value={id}
              required
              defaultChecked={id === selected}
            />
            <span className="flex h-full flex-col gap-1 rounded-2xl border border-stone-300 bg-white px-4 py-3 text-emerald-950 peer-checked:border-emerald-800 peer-checked:bg-emerald-50 peer-checked:ring-1 peer-checked:ring-emerald-800 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4">
              <strong className="pr-5 text-sm">{label}</strong>
              <span className="text-2xl font-semibold tracking-tight">
                ₹{price}
                <span className="text-sm font-normal text-stone-600">
                  {" "}
                  / month
                </span>
              </span>
              <span className="text-sm">{projects} active projects</span>
            </span>
            <CheckCircle2
              aria-hidden
              className="absolute right-3 top-3 hidden size-5 text-emerald-800 peer-checked:block"
            />
          </label>
        ))}
      </div>
      <p className="text-sm text-stone-600">
        Unlimited workers on every plan. Clients join free.
      </p>
    </fieldset>
  );
}

export function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-900 px-5 py-3 font-medium text-white hover:bg-emerald-800 disabled:opacity-60"
    >
      {pending ? (
        <>
          <LoaderCircle className="size-5 animate-spin" aria-hidden />
          Please wait…
        </>
      ) : (
        <>
          {label}
          <ArrowRight className="size-4" aria-hidden />
        </>
      )}
    </button>
  );
}

export function Notice({
  error,
  success,
}: {
  error?: string;
  success?: string;
}) {
  if (error)
    return (
      <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-900">
        {error}
      </p>
    );
  if (success)
    return (
      <p
        role="status"
        className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-950"
      >
        {success}
      </p>
    );
  return null;
}

const subscribe = () => () => {};
export function InviteLink({ token }: { token: string }) {
  const origin = useSyncExternalStore(subscribe, () => window.location.origin, () => "");
  const url = origin ? origin + "/invite/" + encodeURIComponent(token) : "";
  const [message, setMessage] = useState("");
  return (
    <section className="space-y-2 rounded-xl bg-amber-50 p-4 text-sm text-amber-950">
      <p className="font-semibold">Invitation ready</p>
      <p>
        Share this private link directly with the invited person. No email was
        sent.
      </p>
      <input
        className="block w-full rounded-lg border border-amber-200 bg-white p-3"
        aria-label="Invitation link"
        readOnly
        value={url}
        onFocus={(e) => e.target.select()}
      />
      <button
        type="button"
        disabled={!url}
        className="flex cursor-pointer items-center gap-2 py-2 font-semibold"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setMessage("Link copied");
          } catch {
            setMessage("Select the link and copy it manually.");
          }
        }}
      >
        <Copy size={16} aria-hidden />
        Copy link
      </button>
      {url&&<a className="block py-3 font-semibold underline" target="_blank" rel="noreferrer" href={"https://wa.me/?text="+encodeURIComponent("Join my Interior project · प्रोजेक्ट से जुड़ें "+url)}>Invite via WhatsApp ↗</a>}
      <p role="status">{message}</p>
    </section>
  );
}

export function Field({
  name,
  label,
  type = "text",
  autoComplete,
  placeholder,
}: {
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <label className="block min-w-0 space-y-1 text-sm font-medium">
      <span>{label}</span>
      <input
        className="block min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3 text-base font-normal text-emerald-950 outline-emerald-800"
        name={name}
        type={type}
        autoComplete={autoComplete}
        required
        minLength={type === "password" ? 10 : undefined}
        maxLength={type === "password" ? 72 : undefined}
        placeholder={placeholder}
      />
    </label>
  );
}
