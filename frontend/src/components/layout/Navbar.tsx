import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/shop", label: "Categories" },
  { href: "/shop", label: "Brands" },
  { href: "/shop", label: "Deals" },
  { href: "/cart", label: "Cart" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface shadow-sm">
      <div className="border-b border-line bg-surface-strong">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-2 text-xs text-muted sm:px-6 lg:px-8">
          <p>Free shipping for orders over $99</p>
          <div className="flex items-center gap-4">
            <Link href="/dashboard">My Account</Link>
            <Link href="/auth/login">Login</Link>
          </div>
        </div>
      </div>

      <nav className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/" className="text-xl font-extrabold tracking-tight text-foreground">
            SHOPMART
          </Link>

          <div className="flex min-w-[260px] flex-1 items-center overflow-hidden rounded-md border border-line bg-white">
            <input
              type="text"
              placeholder="Search products, brands and categories"
              className="w-full px-4 py-2.5 text-sm outline-none"
            />
            <button
              type="button"
              className="bg-accent px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-accent-strong"
            >
              Search
            </button>
          </div>

          <Link href="/cart" className="rounded-md bg-accent px-4 py-2.5 text-xs font-semibold uppercase text-white hover:bg-accent-strong">
            Cart (0)
          </Link>
        </div>

        <ul className="mt-4 flex flex-wrap items-center gap-4 text-sm font-medium text-muted">
          {links.map((link) => (
            <li key={`${link.href}-${link.label}`}>
              <Link href={link.href} className="transition hover:text-foreground">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
