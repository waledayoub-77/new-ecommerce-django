"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { addToCart, fetchProduct, fetchProducts, getImageUrl } from "@/lib/api";
import { getAccessToken } from "@/lib/authStorage";
import type { Product } from "@/lib/types";

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const productId = params.id;

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      if (!productId) return;

      setLoading(true);
      setError("");
      try {
        const productResponse = await fetchProduct(productId);
        setProduct(productResponse);

        const relatedResponse = await fetchProducts({ page: 1, categoryId: productResponse.category.id });
        setRelatedProducts(relatedResponse.results.filter((item) => item.id !== productResponse.id).slice(0, 4));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load product.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [productId]);

  async function handleAddToCart() {
    if (!product) return;
    const token = getAccessToken();
    if (!token) {
      setMessage("Please login first to add items to cart.");
      return;
    }

    try {
      await addToCart(token, product.id, quantity);
      setMessage("Product added to cart successfully.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Failed to add product to cart.");
    }
  }

  if (loading) {
    return <p className="mx-auto w-full max-w-7xl px-4 py-10 text-sm text-muted sm:px-6 lg:px-8">Loading product...</p>;
  }

  if (error || !product) {
    return <p className="mx-auto w-full max-w-7xl px-4 py-10 text-sm text-red-600 sm:px-6 lg:px-8">{error || "Product not found."}</p>;
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-6 rounded-md border border-line bg-white p-4 md:grid-cols-2 md:p-6">
        <div className="rounded-md border border-line bg-surface-strong">
          <Image
            src={getImageUrl(product.image)}
            alt={product.name}
            width={900}
            height={900}
            className="h-full w-full object-cover"
          />
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-muted">{product.category.name}</p>
          <h1 className="mt-2 text-3xl font-extrabold">{product.name}</h1>
          <p className="mt-4 text-2xl font-bold text-accent">${Number(product.price).toFixed(2)}</p>
          <p className="mt-3 text-sm leading-6 text-muted">{product.description}</p>
          <p className="mt-2 text-sm text-muted">Stock available: {product.stock}</p>

          <div className="mt-5 flex items-center gap-3">
            <label htmlFor="quantity" className="text-sm font-semibold">
              Quantity
            </label>
            <input
              id="quantity"
              type="number"
              min={1}
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
              className="w-24 rounded-md border border-line px-3 py-2 text-sm"
            />
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className="mt-5 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-strong"
          >
            Add to Cart
          </button>

          {message ? <p className="mt-3 text-sm text-muted">{message}</p> : null}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-extrabold">Related Products</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((item) => (
            <article key={item.id} className="overflow-hidden rounded-md border border-line bg-white">
              <Link href={`/product/${item.id}`}>
                <div className="aspect-square overflow-hidden bg-surface-strong">
                  <Image
                    src={getImageUrl(item.image)}
                    alt={item.name}
                    width={500}
                    height={500}
                    className="h-full w-full object-cover"
                  />
                </div>
              </Link>
              <div className="p-3">
                <Link href={`/product/${item.id}`} className="text-sm font-semibold hover:text-accent">
                  {item.name}
                </Link>
                <p className="mt-1 text-sm text-accent">${Number(item.price).toFixed(2)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
