import Link from "next/link";
import Image from "next/image";

const quickCategories = [
  "Laptops",
  "Smartphones",
  "Headphones",
  "Smart Watches",
  "Gaming",
  "Cameras",
  "Accessories",
  "TV & Audio",
];

export default function HeroSection() {
  return (
    <section className="border-b border-line bg-surface-strong/50">
      <div className="mx-auto grid w-full max-w-7xl gap-4 px-4 py-6 sm:px-6 lg:grid-cols-[240px_1fr_280px] lg:px-8">
        <aside className="hidden rounded-md border border-line bg-white p-3 lg:block">
          <p className="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-muted">Top Categories</p>
          <ul className="mt-2 space-y-1">
            {quickCategories.map((category) => (
              <li key={category}>
                <Link href="/shop" className="block rounded px-2 py-2 text-sm text-foreground hover:bg-surface-strong">
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        <div className="overflow-hidden rounded-md border border-line bg-[#e9eff8]">
          <div className="grid items-center gap-4 p-6 sm:p-8 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Smart Tech Week</p>
              <h1 className="mt-2 max-w-md text-3xl font-extrabold leading-tight sm:text-4xl">
                Noise Cancelling Headphones at 35% OFF
              </h1>
              <p className="mt-3 max-w-md text-sm text-muted">
                Premium audio performance, all-day comfort, and fast delivery from trusted brands.
              </p>
              <Link
                href="/shop"
                className="mt-5 inline-flex rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-strong"
              >
                Shop Collection
              </Link>
            </div>

            <Image
              src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&q=80"
              alt="Headphone promotion"
              width={700}
              height={520}
              className="h-[220px] w-full rounded-md object-cover sm:h-[260px]"
              priority
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <article className="rounded-md border border-line bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Daily Deal</p>
            <h3 className="mt-2 text-lg font-bold">Smart Watch Bundle</h3>
            <p className="mt-1 text-sm text-muted">Starting from $129.00</p>
            <Link href="/shop" className="mt-3 inline-block text-sm font-semibold text-accent hover:text-accent-strong">
              Buy now
            </Link>
          </article>

          <article className="overflow-hidden rounded-md border border-line bg-white">
            <Image
              src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80"
              alt="Smartphone promotion"
              width={600}
              height={420}
              className="h-[140px] w-full object-cover"
            />
            <div className="p-4">
              <p className="text-sm font-semibold">New arrivals every week</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
