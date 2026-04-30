import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-line bg-white">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <h3 className="text-xl font-extrabold">SHOPMART</h3>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted">
            Your trusted online destination for electronics, accessories, and smart lifestyle devices.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide">Shop</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <Link href="/shop">All Products</Link>
            </li>
            <li>
              <Link href="/shop">Top Deals</Link>
            </li>
            <li>
              <Link href="/shop">Best Sellers</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide">Account</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <Link href="/auth/login">Login</Link>
            </li>
            <li>
              <Link href="/auth/register">Register</Link>
            </li>
            <li>
              <Link href="/dashboard">My Orders</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line/80 py-4 text-center text-xs text-muted">
        © 2026 Shopmart. All rights reserved.
      </div>
    </footer>
  );
}
