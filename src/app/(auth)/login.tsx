"use client";

import { useEffect, useRef, useState } from "react";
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

import { loadStage } from "./stage";
type Role = "CONTRACTOR" | "LABOR" | "USER";
export function LoginForm({staging,test}:{staging:boolean;test?:string}) {
  const [role, setRole] = useState<Role>(test==="LABOR"||test==="USER"?test:"CONTRACTOR");
  const [testMode, setTestMode] = useState(staging && !!test);
  const [accounts,setAccounts]=useState<Awaited<ReturnType<typeof loadStage>>|null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const requested=useRef(false);
  useEffect(()=>{
    if(!staging||!testMode||accounts||requested.current)return;
    requested.current=true;
    loadStage().then(setAccounts).catch(()=>{
      requested.current=false;setTestMode(false);
      setError("Staging accounts unavailable. Try again.");
    });
  },[staging,testMode,accounts]);
  const preset=testMode?accounts?.[role]:null;
  function toggle(enabled:boolean){
    if(enabled&&!staging){
      setError("Open the protected staging site to use test accounts.");
      return;
    }
    setPassword("");setEmail("");setTestMode(enabled);setError(null);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const login = preset?.email ?? String(fields.get("username") || "");
    const secret = preset?.password ?? String(fields.get("password") || "");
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
          <label className="flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-950">
            <input
              type="checkbox"
              checked={testMode}
              disabled={loading}
              onChange={(event) => {
                toggle(event.target.checked);
              }}
            />
            Use a staging test account{!staging && " ↗"}
          </label>
          <div className="space-y-1.5">
            <label className="text-sm font-medium" htmlFor="email">
              Email
            </label>
            <Input
              id="email"
              type="email"
              readOnly={testMode}
              value={preset?.email ?? email}
              name="username"
              autoComplete={testMode?"off":"username"}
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
              readOnly={testMode} value={preset?.password ?? password}
              autoComplete={testMode?"off":"current-password"}
              onChange={(event) => { setPassword(event.target.value); }}
              required
            />
          </div>

          {testMode && !preset && <p role="status">Preparing test workspace…</p>}
          {error ? (
            <p role="alert" className="text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          ) : null}

          <Button type="submit" disabled={loading || (testMode && !preset)} className="w-full">
            {loading ? "Signing in..." : "Sign in"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
