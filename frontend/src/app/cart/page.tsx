"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchCart, removeCartItem, updateCartItem } from "@/lib/api";
import { getAccessToken } from "@/lib/authStorage";
import type { Cart } from "@/lib/types";

export default function CartPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadCart() {
    const token = getAccessToken();
    if (!token) {
      setError("Please login to view your cart.");
      setLoading(false);
      return;
    }

    try {
      setError("");
      const data = await fetchCart(token);
      setCart(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load cart.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const run = async () => {
      await loadCart();
    };

    run();
  }, []);

  async function handleQuantityChange(itemId: number, quantity: number) {
    const token = getAccessToken();
    if (!token) return;
    try {
      await updateCartItem(token, itemId, quantity);
      await loadCart();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update quantity.");
    }
  }

  async function handleRemove(itemId: number) {
    const token = getAccessToken();
    if (!token) return;
    try {
      await removeCartItem(token, itemId);
      await loadCart();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to remove item.");
    }
  }

  if (loading) {
    return <p className="mx-auto w-full max-w-7xl px-4 py-10 text-sm text-muted sm:px-6 lg:px-8">Loading cart...</p>;
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold">Your Cart</h1>
      {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}

      {!cart || cart.items.length === 0 ? (
        <div className="mt-6 rounded-md border border-line bg-white p-6">
          <p className="text-sm text-muted">Your cart is empty.</p>
          <Link href="/shop" className="mt-3 inline-block text-sm font-semibold text-accent hover:text-accent-strong">
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="rounded-md border border-line bg-white">
            {cart.items.map((item) => (
              <div key={item.id} className="flex flex-wrap items-center justify-between gap-4 border-b border-line p-4 last:border-b-0">
                <div>
                  <p className="text-sm font-semibold">{item.product_name}</p>
                  <p className="text-xs text-muted">${Number(item.product_price).toFixed(2)} each</p>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) => handleQuantityChange(item.id, Math.max(1, Number(e.target.value) || 1))}
                    className="w-20 rounded-md border border-line px-2 py-1.5 text-sm"
                  />
                  <p className="w-24 text-right text-sm font-semibold">${Number(item.subtotal).toFixed(2)}</p>
                  <button
                    type="button"
                    onClick={() => handleRemove(item.id)}
                    className="text-xs font-semibold text-red-600 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="rounded-md border border-line bg-white p-4">
            <h2 className="text-sm font-bold uppercase tracking-wide">Summary</h2>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span>Total</span>
              <span className="font-bold text-accent">${Number(cart.total_price).toFixed(2)}</span>
            </div>
            <Link
              href="/checkout"
              className="mt-4 block rounded-md bg-accent px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-accent-strong"
            >
              Proceed to Checkout
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
