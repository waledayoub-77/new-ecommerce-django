import Link from "next/link";
import Image from "next/image";

export default function PromoSection() {
  return (
    <section className="mx-auto grid w-full max-w-7xl gap-4 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:px-8">
      <article className="rounded-md border border-line bg-white p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Business Snapshot</p>
        <h3 className="mt-2 text-2xl font-extrabold text-foreground">Winning customer trust at scale</h3>
        <p className="mt-3 text-sm leading-6 text-muted">
          Reliable support, fast logistics, and quality guarantee across all categories.
        </p>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <div className="rounded-md bg-accent p-3 text-white">
            <p className="text-xl font-extrabold">$12.5M</p>
            <p className="text-[11px] uppercase tracking-wide">Annual Sales</p>
          </div>
          <div className="rounded-md bg-accent p-3 text-white">
            <p className="text-xl font-extrabold">12K+</p>
            <p className="text-[11px] uppercase tracking-wide">Products</p>
          </div>
          <div className="rounded-md bg-accent p-3 text-white">
            <p className="text-xl font-extrabold">725+</p>
            <p className="text-[11px] uppercase tracking-wide">Brands</p>
          </div>
        </div>

        <Link href="/shop" className="mt-6 inline-flex text-sm font-semibold text-accent hover:text-accent-strong">
          Explore all products
        </Link>
      </article>

      <article className="overflow-hidden rounded-md border border-line bg-white">
        <div className="aspect-[16/9]">
          <Image
            src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80"
            alt="Tech product showcase"
            width={1200}
            height={750}
            className="h-full w-full object-cover"
          />
        </div>
      </article>
    </section>
  );
}
