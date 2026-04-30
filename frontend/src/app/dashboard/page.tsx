"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchOrders } from "@/lib/api";
import { clearAuthSession, getAccessToken, getStoredUsername } from "@/lib/authStorage";
import type { Order } from "@/lib/types";

export default function DashboardPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      const token = getAccessToken();
      setUsername(getStoredUsername());

      if (!token) {
        setError("Please login to view your dashboard.");
        setLoading(false);
        return;
      }

      try {
        const data = await fetchOrders(token);
        setOrders(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load orders.");
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  function handleLogout() {
    clearAuthSession();
    window.location.href = "/auth/login";
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">Dashboard</h1>
          <p className="mt-1 text-sm text-muted">Manage your profile, orders, and addresses.</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-md border border-line px-3 py-2 text-sm font-semibold hover:bg-surface-strong"
        >
          Logout
        </button>
      </div>

      {error ? (
        <div className="rounded-md border border-line bg-white p-5">
          <p className="text-sm text-red-600">{error}</p>
          <Link href="/auth/login" className="mt-3 inline-block text-sm font-semibold text-accent hover:text-accent-strong">
            Go to Login
          </Link>
        </div>
      ) : null}

      {!error ? (
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <aside className="rounded-md border border-line bg-white p-4">
            <h2 className="text-sm font-bold uppercase tracking-wide">Profile</h2>
            <p className="mt-3 text-sm">Username: {username || "Customer"}</p>
            <p className="mt-1 text-sm text-muted">Email and account details can be extended in next step.</p>

            <h3 className="mt-6 text-sm font-bold uppercase tracking-wide">Saved Addresses</h3>
            <div className="mt-3 rounded border border-line bg-surface-strong p-3 text-sm text-muted">
              42 Silicon Avenue, Apt 7B, San Francisco, CA
            </div>
          </aside>

          <div className="rounded-md border border-line bg-white p-4">
            <h2 className="text-sm font-bold uppercase tracking-wide">Orders</h2>
            {loading ? <p className="mt-3 text-sm text-muted">Loading orders...</p> : null}

            {!loading && orders.length === 0 ? (
              <p className="mt-3 text-sm text-muted">No orders yet. Start shopping to place your first order.</p>
            ) : null}

            <div className="mt-3 space-y-3">
              {orders.map((order) => (
                <article key={order.id} className="rounded border border-line p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold">Order #{order.id}</p>
                    <span className="rounded bg-surface-strong px-2 py-1 text-xs font-semibold">{order.status}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted">Items: {order.items.length}</p>
                  <p className="text-sm text-muted">Total: ${Number(order.total_amount).toFixed(2)}</p>
                  <p className="text-xs text-muted">Placed: {new Date(order.created_at).toLocaleString()}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
