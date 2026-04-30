"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { checkout, fetchCart } from "@/lib/api";
import { getAccessToken } from "@/lib/authStorage";
import type { Cart, Order } from "@/lib/types";

export default function CheckoutPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);

  useEffect(() => {
    async function loadCart() {
      const token = getAccessToken();
      if (!token) {
        setError("Please login to checkout.");
        setLoading(false);
        return;
      }

      try {
        const data = await fetchCart(token);
        setCart(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load checkout data.");
      } finally {
        setLoading(false);
      }
    }

    loadCart();
  }, []);

  async function handlePlaceOrder() {
    const token = getAccessToken();
    if (!token) return;

    setPlacingOrder(true);
    setError("");
    try {
      const order = await checkout(token);
      setCreatedOrder(order);
      setCart(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to place order.");
    } finally {
      setPlacingOrder(false);
    }
  }

  if (loading) {
    return <p className="mx-auto w-full max-w-7xl px-4 py-10 text-sm text-muted sm:px-6 lg:px-8">Loading checkout...</p>;
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold">Checkout</h1>
      {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}

      {createdOrder ? (
        <div className="mt-6 rounded-md border border-line bg-white p-6">
          <h2 className="text-xl font-bold">Order placed successfully</h2>
          <p className="mt-2 text-sm text-muted">Order ID: #{createdOrder.id}</p>
          <p className="mt-1 text-sm text-muted">Total: ${Number(createdOrder.total_amount).toFixed(2)}</p>
          <Link href="/dashboard" className="mt-4 inline-block text-sm font-semibold text-accent hover:text-accent-strong">
            View your orders
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="rounded-md border border-line bg-white p-4 sm:p-6">
            <h2 className="text-lg font-bold">Shipping Information</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <input placeholder="First Name" className="rounded-md border border-line px-3 py-2 text-sm" />
              <input placeholder="Last Name" className="rounded-md border border-line px-3 py-2 text-sm" />
              <input placeholder="Email" className="rounded-md border border-line px-3 py-2 text-sm sm:col-span-2" />
              <input placeholder="Phone" className="rounded-md border border-line px-3 py-2 text-sm sm:col-span-2" />
              <input placeholder="Address" className="rounded-md border border-line px-3 py-2 text-sm sm:col-span-2" />
              <input placeholder="City" className="rounded-md border border-line px-3 py-2 text-sm" />
              <input placeholder="ZIP Code" className="rounded-md border border-line px-3 py-2 text-sm" />
            </div>

            <h3 className="mt-6 text-sm font-bold uppercase tracking-wide">Payment (Mock UI)</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <input placeholder="Card Number" className="rounded-md border border-line px-3 py-2 text-sm sm:col-span-2" />
              <input placeholder="MM/YY" className="rounded-md border border-line px-3 py-2 text-sm" />
              <input placeholder="CVV" className="rounded-md border border-line px-3 py-2 text-sm" />
            </div>
          </div>

          <aside className="rounded-md border border-line bg-white p-4">
            <h2 className="text-sm font-bold uppercase tracking-wide">Order Summary</h2>
            <div className="mt-3 space-y-2">
              {cart?.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-sm">
                  <span className="text-muted">
                    {item.product_name} x {item.quantity}
                  </span>
                  <span>${Number(item.subtotal).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-sm font-bold">
              <span>Total</span>
              <span className="text-accent">${Number(cart?.total_price || 0).toFixed(2)}</span>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={placingOrder || !cart || cart.items.length === 0}
              className="mt-4 w-full rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50 hover:bg-accent-strong"
            >
              {placingOrder ? "Placing order..." : "Place Order"}
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}
