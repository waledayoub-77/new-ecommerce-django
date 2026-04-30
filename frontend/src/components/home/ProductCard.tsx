import Link from "next/link";
import type { Product } from "@/lib/types";
import { getImageUrl } from "@/lib/api";
import Image from "next/image";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const price = Number(product.price);
  const oldPrice = price * 1.15;

  return (
    <article className="group overflow-hidden rounded-md border border-line bg-white">
      <div className="relative aspect-[1/1] overflow-hidden bg-surface-strong">
        <span className="absolute left-2 top-2 z-10 rounded bg-accent px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
          {product.stock > 20 ? "In Stock" : "Low Stock"}
        </span>
        <Link href={`/product/${product.id}`}>
          <Image
            src={getImageUrl(product.image)}
            alt={product.name}
            width={800}
            height={800}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </Link>
      </div>
      <div className="p-3">
        <p className="text-[11px] uppercase tracking-[0.12em] text-muted">{product.category.name}</p>
        <Link href={`/product/${product.id}`} className="mt-1 block line-clamp-2 text-sm font-semibold text-foreground hover:text-accent">
          {product.name}
        </Link>
        <div className="mt-2 flex items-center gap-2">
          <p className="text-sm font-bold text-accent">${price.toFixed(2)}</p>
          <p className="text-xs text-muted line-through">${oldPrice.toFixed(2)}</p>
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-muted">
          <span>{product.is_available ? "Available" : "Unavailable"}</span>
          <span>{product.stock} units</span>
        </div>
      </div>
    </article>
  );
}
