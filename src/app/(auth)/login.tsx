"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";

import type { FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const roles = [
  ["CONTRACTOR", "Contractor", "Manage projects and estimates"],
  ["LABOR", "Labour", "आज की रिपोर्ट और साइट अपडेट"],
  ["USER", "Client", "Review designs and progress"],
] as const;

export function LoginForm({ staging }: { staging: boolean }) {

  const [role, setRole] = useState<"CONTRACTOR" | "LABOR" | "USER">(
    "CONTRACTOR",
  );
  const [opening, setOpening] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function openTest(value: string) {
    setOpening(value);
    setError(null);
    try {
      const result = await signIn("staging", { role: value, redirect: false });
      if (!result?.ok || result.error) throw new Error();
      window.location.replace("/dashboard");
    } catch {
      setError("Could not open this test account. Please try again.");
      setOpening(null);
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        role,
        redirect: false,
      });
      if (!result?.ok || result.error) {
        setError("Check your account type, email and password.");
        return;
      }
      window.location.replace("/dashboard");
    } catch {
      setError("Couldn't sign in. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
        <CardDescription>
          Choose your role to open your project dashboard.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {staging && (
          <div className="space-y-3">
            <p className="text-sm text-stone-600">Shared staging data · Changes are saved</p>
            {roles.map(([value, label, hint]) => (
              <button key={value} type="button" disabled={!!opening || loading}
                className="flex w-full items-center justify-between rounded-xl border border-emerald-900/20 p-4 text-left hover:bg-emerald-50 focus-visible:ring-2 disabled:opacity-60"
                onClick={() => openTest(value)}>
                <span><strong className="block">{opening === value ? "Opening…" : "Continue as " + label}</strong>
                <small className="text-stone-600">{hint}</small></span>
                <span aria-hidden="true">→</span>
              </button>
            ))}
          </div>
        )}
        <details open={!staging} className="mt-5">
          <summary className="mb-4 cursor-pointer text-sm font-medium">Sign in with email and password</summary>
        <form className="space-y-4" onSubmit={onSubmit}>
          <fieldset disabled={loading}>
            <legend className="mb-2 text-sm font-medium">Account type</legend>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  ["CONTRACTOR", "Contractor"],
                  ["LABOR", "Labour"],
                  ["USER", "Client"],
                ] as const
              ).map(([value, label]) => (
                <label key={value} className="cursor-pointer">
                  <input
                    className="peer sr-only"
                    name="accountType"
                    type="radio"
                    checked={role === value}
                    onChange={() => {
                      setRole(value);

                      setPassword("");
                      setError(null);
                    }}
                  />
                  <span className="block rounded-lg border px-2 py-2.5 text-center text-sm font-medium peer-checked:border-emerald-800 peer-checked:bg-emerald-900 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-700">
                    {label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="space-y-1.5">
            <label className="text-sm font-medium" htmlFor="email">
              Email
            </label>
            <Input
              id="email"
              type="email"

              value={email}
              autoComplete="email"
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium" htmlFor="password">
              Password
            </label>
            <Input
              id="password"
              type="password"
              value={password}
              autoComplete="current-password"
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>



          <Button type="submit" disabled={loading || !!opening} className="w-full">
            {loading ? "Signing in..." : "Sign in"}
          </Button>
        </form>
        </details>
        {error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}
      </CardContent>
    </Card>
  );
}
