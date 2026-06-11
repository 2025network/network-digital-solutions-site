"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function AdminLoginForm({ isConfigured }: { isConfigured: boolean }) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(data.error || "Login failed.");
        return;
      }

      router.push("/admin/leads");
      router.refresh();
    } catch {
      setError("Unable to log in right now.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-3xl font-bold text-[#071225]">Admin Login</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        Sign in to view saved Network Digital Solutions enquiries.
      </p>

      {!isConfigured ? (
        <p className="mt-5 rounded-md bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
          Admin login is not configured. Add ADMIN_USERNAME and ADMIN_PASSWORD to your environment.
        </p>
      ) : null}

      <label className="mt-6 block text-sm font-semibold text-[#071225]">
        Username
        <input
          className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 font-normal outline-none focus:border-violet-600"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          autoComplete="username"
          required
        />
      </label>
      <label className="mt-4 block text-sm font-semibold text-[#071225]">
        Password
        <input
          className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 font-normal outline-none focus:border-violet-600"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          required
        />
      </label>
      <button
        type="submit"
        disabled={isLoading || !isConfigured}
        className="mt-6 w-full rounded-md bg-violet-700 px-5 py-3 font-semibold text-white transition hover:bg-[#071225] disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {isLoading ? "Signing in..." : "View Leads"}
      </button>
      {error ? <p className="mt-4 rounded-md bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{error}</p> : null}
    </form>
  );
}
