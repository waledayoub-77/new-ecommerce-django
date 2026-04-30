"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { loginUser, registerUser } from "@/lib/api";
import { setAuthSession } from "@/lib/authStorage";

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await registerUser({ username, email, password });
      const tokens = await loginUser({ username, password });
      setAuthSession(tokens.access, tokens.refresh, username);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-md border border-line bg-white p-6 sm:p-8">
        <h1 className="text-3xl font-extrabold">Register</h1>
        <p className="mt-2 text-sm text-muted">Create your account to start shopping.</p>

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
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            className="w-full rounded-md border border-line px-3 py-2.5 text-sm"
            required
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password (min 8 chars)"
            className="w-full rounded-md border border-line px-3 py-2.5 text-sm"
            required
          />

          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50 hover:bg-accent-strong"
          >
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="mt-4 text-sm text-muted">
          Already have an account?{" "}
          <Link href="/auth/login" className="font-semibold text-accent hover:text-accent-strong">
            Login here
          </Link>
        </p>
      </div>
    </section>
  );
}
