import type { Product } from "@/lib/types";
import ProductCard from "./ProductCard";
import SectionHeader from "./SectionHeader";

type FeaturedProductsSectionProps = {
  products: Product[];
};

export default function FeaturedProductsSection({ products }: FeaturedProductsSectionProps) {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Featured Deals"
        title="Best Offers This Week"
        description="Top-rated electronics at discounted prices. Fast shipping and secure checkout included."
      />

      <div className="mb-4 flex items-center justify-between rounded-md border border-line bg-accent px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white">
        <span>Deal of the day</span>
        <span>Ends in 08:42:15</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
