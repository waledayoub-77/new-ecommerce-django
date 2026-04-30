"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { loginUser } from "@/lib/api";
import { setAuthSession } from "@/lib/authStorage";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const tokens = await loginUser({ username, password });
      setAuthSession(tokens.access, tokens.refresh, username);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-md border border-line bg-white p-6 sm:p-8">
        <h1 className="text-3xl font-extrabold">Login</h1>
        <p className="mt-2 text-sm text-muted">Use your account to access cart, checkout, and orders.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            type="text"
            placeholder="Username"
            className="w-full rounded-md border border-line px-3 py-2.5 text-sm"
            required
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            className="w-full rounded-md border border-line px-3 py-2.5 text-sm"
            required
          />

          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50 hover:bg-accent-strong"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-4 text-sm text-muted">
          No account?{" "}
          <Link href="/auth/register" className="font-semibold text-accent hover:text-accent-strong">
            Register here
          </Link>
        </p>
      </div>
    </section>
  );
}
