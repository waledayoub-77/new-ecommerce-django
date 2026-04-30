"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { fetchProducts } from "@/lib/supabase/supabase-service";
import type { Product } from "@/lib/types";

type SortOption = "-created_at" | "price" | "-price";

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("-created_at");
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const totalPages = Math.max(1, Math.ceil(totalCount / 10));

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      setError("");
      try {
        const response = await fetchProducts({
          page,
          search,
          ordering: sort,
          categoryId: selectedCategoryId,
        });
        setProducts(response.results);
        setTotalCount(response.count);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load products.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [page, search, sort, selectedCategoryId]);

  const categories = useMemo(() => {
    const map = new Map<number, string>();
    for (const product of products) {
      map.set(product.category.id, product.category.name);
    }
    return Array.from(map.entries()).map(([id, name]) => ({ id, name }));
  }, [products]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  }

  function handleCategoryChange(categoryId: number | null) {
    setSelectedCategoryId(categoryId);
    setPage(1);
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold">Shop Products</h1>
          <p className="mt-1 text-sm text-muted">Discover electronics from your Django backend data.</p>
        </div>
        <div className="rounded-md border border-line bg-white px-3 py-2 text-sm text-muted">{totalCount} products found</div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="rounded-md border border-line bg-white p-4">
          <h2 className="text-sm font-bold uppercase tracking-wide">Filters</h2>

          <div className="mt-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Category</p>
            <button
              type="button"
              onClick={() => handleCategoryChange(null)}
              className={`mb-2 block w-full rounded px-2 py-1.5 text-left text-sm ${
                selectedCategoryId === null ? "bg-accent text-white" : "hover:bg-surface-strong"
              }`}
            >
              All Categories
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryChange(category.id)}
                className={`mb-2 block w-full rounded px-2 py-1.5 text-left text-sm ${
                  selectedCategoryId === category.id ? "bg-accent text-white" : "hover:bg-surface-strong"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </aside>

        <div>
          <div className="mb-4 flex flex-col gap-3 rounded-md border border-line bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
            <form onSubmit={handleSearchSubmit} className="flex w-full items-center gap-2 sm:max-w-md">
              <input
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                type="text"
                placeholder="Search products"
                className="w-full rounded-md border border-line px-3 py-2 text-sm outline-none focus:border-accent"
              />
              <button type="submit" className="rounded-md bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-accent-strong">
                Search
              </button>
            </form>

            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as SortOption);
                setPage(1);
              }}
              className="rounded-md border border-line px-3 py-2 text-sm outline-none"
            >
              <option value="-created_at">Newest</option>
              <option value="price">Price: Low to High</option>
              <option value="-price">Price: High to Low</option>
            </select>
          </div>

          {error ? <p className="mb-4 text-sm text-red-600">{error}</p> : null}
          {loading ? <p className="mb-4 text-sm text-muted">Loading products...</p> : null}

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <article key={product.id} className="overflow-hidden rounded-md border border-line bg-white">
                <Link href={`/product/${product.id}`}>
                  <div className="aspect-square overflow-hidden bg-surface-strong">
                    <Image
                      src={getImageUrl(product.image)}
                      alt={product.name}
                      width={600}
                      height={600}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </Link>
                <div className="p-3">
                  <p className="text-[11px] uppercase tracking-wide text-muted">{product.category.name}</p>
                  <Link href={`/product/${product.id}`} className="mt-1 block text-sm font-semibold hover:text-accent">
                    {product.name}
                  </Link>
                  <p className="mt-2 text-sm font-bold text-accent">${Number(product.price).toFixed(2)}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              className="rounded-md border border-line px-3 py-2 text-sm disabled:opacity-40"
            >
              Prev
            </button>
            <span className="text-sm text-muted">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
              className="rounded-md border border-line px-3 py-2 text-sm disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
