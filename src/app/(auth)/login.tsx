"use client";

import { useState } from "react";
import { getSession, signIn } from "next-auth/react";

import type { ChangeEvent, FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const TEST_EMAIL = "contractor@local.dev";

export function LoginForm() {
  const [role, setRole] = useState<"CONTRACTOR" | "LABOR" | "USER">(
    "CONTRACTOR",
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [testMode, setTestMode] = useState(false);
  const [checking, setChecking] = useState(false);
  const busy = checking || loading;

  async function chooseTestContractor(event: ChangeEvent<HTMLInputElement>) {
    const { checked, form } = event.currentTarget;
    if (busy) return;
    setError(null);
    setTestMode(checked);
    if (!checked) {
      setPassword("");
      return;
    }
    // Don't send or copy a different user's password to the test account.
    const fields = new FormData(form ?? undefined);
    const sameAccount =
      String(fields.get("username") || "")
        .trim()
        .toLowerCase() === TEST_EMAIL;
    const typed = sameAccount ? String(fields.get("password") || "") : "";
    setPassword("");
    setChecking(true);
    try {
      const session = await getSession();
      if (
        session?.user?.role === "CONTRACTOR" &&
        session.user.email?.toLowerCase() === TEST_EMAIL
      ) {
        window.location.replace("/contractor");
        return;
      }
      if (typed) {
        await authenticate(TEST_EMAIL, typed, true);
      } else {
        requestAnimationFrame(() =>
          form?.querySelector<HTMLInputElement>("#password")?.focus(),
        );
      }
    } catch {
      setError("Couldn't check your session. Enter your password to sign in.");
    } finally {
      setChecking(false);
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    const login = String(fields.get("username") || "");
    const secret = String(fields.get("password") || "");
    await authenticate(testMode ? TEST_EMAIL : login, secret, testMode);
  }

  async function authenticate(login: string, secret: string, test: boolean) {
    setError(null);
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email: login,
        password: secret,
        role: test ? "CONTRACTOR" : role,
        redirect: false,
      });
      if (!result?.ok || result.error) {
        setError("Check your account type, email and password.");
        return;
      }
      window.location.replace(test ? "/contractor" : "/dashboard");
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
        <form className="space-y-4" onSubmit={onSubmit}>
          <fieldset disabled={busy}>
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
                      setTestMode(false);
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
          {role === "CONTRACTOR" && (
            <label className="flex cursor-pointer items-center gap-3 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-950">
              <input
                type="checkbox"
                className="size-4 shrink-0 accent-emerald-900"
                checked={testMode}
                disabled={busy}
                onChange={chooseTestContractor}
              />
              <span>
                Use contractor test account
                {testMode && (
                  <span
                    className="mt-0.5 block text-xs text-emerald-800"
                    role="status"
                  >
                    {checking
                      ? "Checking session…"
                      : "Enter the test password to sign in."}
                  </span>
                )}
              </span>
            </label>
          )}
          <div className="space-y-1.5">
            <label className="text-sm font-medium" htmlFor="email">
              Email
            </label>
            <Input
              id="email"
              type="email"
              value={testMode ? TEST_EMAIL : email}
              readOnly={testMode}
              disabled={busy}
              name="username"
              autoComplete="username"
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
              name="password"
              type="password"
              value={password}
              disabled={busy}
              autoComplete={testMode ? "off" : "current-password"}
              onChange={(event) => {
                setPassword(event.target.value);
              }}
              required
            />
          </div>

          {error ? (
            <p role="alert" className="text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          ) : null}

          <Button type="submit" disabled={busy} className="w-full">
            {loading
              ? "Signing in…"
              : checking
                ? "Checking session…"
                : "Sign in"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
