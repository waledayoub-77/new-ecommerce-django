"use client";

import CategoriesSection from "@/components/home/CategoriesSection";
import FeaturedProductsSection from "@/components/home/FeaturedProductsSection";
import HeroSection from "@/components/home/HeroSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import PromoSection from "@/components/home/PromoSection";
import { fetchProducts } from "@/lib/supabase/supabase-service";
import type { Product } from "@/lib/types";
import { useEffect, useMemo, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHomeData() {
      try {
        const response = await fetchProducts({ page: 1, limit: 8 });
        setProducts(response.results);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadHomeData();
  }, []);

  const categoryCards = useMemo(() => {
    const byCategory = new Map<number, { id: number; title: string; subtitle: string; image: string }>();

    for (const product of products) {
      if (!byCategory.has(product.category.id)) {
        byCategory.set(product.category.id, {
          id: product.category.id,
          title: product.category.name,
          subtitle: `Shop the latest in ${product.category.name.toLowerCase()}`,
          image: product.image,
        });
      }
    }

    return Array.from(byCategory.values()).slice(0, 3);
  }, [products]);

  return (
    <div>
      <HeroSection />
      <FeaturedProductsSection products={products.slice(0, 8)} />
      <CategoriesSection categories={categoryCards} />
      <PromoSection />
      <NewsletterSection />
      {loading ? <p className="mx-auto max-w-7xl px-4 pb-8 text-sm text-muted sm:px-6 lg:px-8">Loading products...</p> : null}
    </div>
  );
}
