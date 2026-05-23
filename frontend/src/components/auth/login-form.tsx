"use client";

import { useState } from "react";
import { Bot, Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const demoAccounts = [
  { email: "admin@opsai.demo", role: "Admin", password: "password" },
  { email: "support@opsai.demo", role: "Support", password: "password" },
  { email: "sales@opsai.demo", role: "Sales", password: "password" },
];

export function LoginForm() {
  const { login } = useAuth();
  const [email, setEmail] = useState("admin@opsai.demo");
  const [password, setPassword] = useState("password");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setSubmitting(false);
    }
  }

  function fillDemo(account: (typeof demoAccounts)[0]) {
    setEmail(account.email);
    setPassword(account.password);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-4">
      <Card className="w-full max-w-md border-zinc-800">
        <CardHeader className="text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600">
            <Bot className="h-6 w-6 text-white" />
          </div>
          <CardTitle className="text-xl">Sign in to OpsAI</CardTitle>
          <CardDescription>AI customer operations for your business</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs text-zinc-500">Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-zinc-500">Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>
            {error ? (
              <p className="text-xs text-red-400">{error}</p>
            ) : null}
            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in…
                </>
              ) : (
                "Sign in"
              )}
            </Button>
          </form>

          <div className="mt-6 border-t border-zinc-800 pt-4">
            <p className="mb-2 text-center text-[10px] uppercase tracking-wider text-zinc-600">
              Demo accounts
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {demoAccounts.map((account) => (
                <button
                  key={account.email}
                  type="button"
                  onClick={() => fillDemo(account)}
                  className="rounded-md border border-zinc-800 px-2.5 py-1 text-[10px] text-zinc-400 transition-colors hover:border-zinc-600 hover:text-zinc-200"
                >
                  {account.role}
                </button>
              ))}
            </div>
            <p className="mt-2 text-center text-[10px] text-zinc-600">
              All demo passwords: <span className="text-zinc-500">password</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
