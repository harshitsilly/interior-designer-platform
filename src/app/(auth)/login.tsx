"use client";

import { useRef, useState } from "react";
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

const testAccounts = {
  CONTRACTOR: "contractor@local.dev",
  LABOR: "labor@local.dev",
  USER: "user@local.dev",
};

export function LoginForm() {
  const [role, setRole] = useState<"CONTRACTOR" | "LABOR" | "USER">(
    "CONTRACTOR",
  );
  const [testMode, setTestMode] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const selection = useRef(0);
  const [hint, setHint] = useState("");

  async function selectTest(enabled: boolean, next: keyof typeof testAccounts) {
    const request = ++selection.current;
    const account = testAccounts[next];
    setTestMode(enabled);
    setEmail(enabled ? account : "");
    setPassword("");
    setError(null);
    setHint("");
    if (!enabled) return;
    try {
      if ("PasswordCredential" in window && navigator.credentials) {
        const saved = await navigator.credentials.get({
          password: true, mediation: "optional",
        } as CredentialRequestOptions & {password: true});
        if (request !== selection.current) return;
        if (saved?.type === "password" && saved.id.toLowerCase() === account &&
            "password" in saved && typeof saved.password === "string") {
          setPassword(saved.password);
          return;
        }
      }
    } catch {
      // Native password autofill remains available if the browser declines.
    }
    if (request === selection.current)
      setHint("Choose the saved password for this role or enter it once and save it in your browser.");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    selection.current++;
    const fields = new FormData(event.currentTarget);
    const login = testMode ? testAccounts[role] : String(fields.get("username") || "");
    const secret = String(fields.get("password") || "");
    setError(null);
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email: login,
        password: secret,
        role,
        redirect: false,
      });
      if (!result?.ok || result.error) {
        setError("Check your account type, email and password.");
        return;
      }
      if (testMode && "PasswordCredential" in window && navigator.credentials) {
        try {
          const Ctor = window.PasswordCredential as new (options: {id:string; password:string; name:string}) => Credential;
          await navigator.credentials.store(new Ctor({ id: login, password: secret, name: "Interior Studio · " + role }));
        } catch {
          // Saving is optional.
        }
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
                      if (testMode) void selectTest(true, value);
                      else setPassword("");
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
          <label className="flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-950">
            <input
              type="checkbox"
              checked={testMode}
              disabled={loading}
              onChange={(event) => {
                void selectTest(event.target.checked, role);
              }}
            />
            Use a staging test account
          </label>
          <div className="space-y-1.5">
            <label className="text-sm font-medium" htmlFor="email">
              Email
            </label>
            <Input
              id="email"
              type="email"
              readOnly={testMode}
              value={email}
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
              autoComplete="current-password"
              onChange={(event) => { selection.current++; setHint(""); setPassword(event.target.value); }}
              required
            />
          </div>

          {hint && !password && <p className="text-sm text-stone-600" role="status">{hint}</p>}
          {error ? (
            <p role="alert" className="text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          ) : null}

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Signing in..." : "Sign in"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
