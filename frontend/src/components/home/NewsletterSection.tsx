export default function NewsletterSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 sm:pb-12 lg:px-8">
      <div className="rounded-md border border-line bg-white px-6 py-8 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Newsletter</p>
        <h3 className="mt-2 max-w-2xl text-2xl font-extrabold sm:text-3xl">Get updates on new arrivals and weekly discounts.</h3>
        <form className="mt-5 flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full rounded-md border border-line bg-surface-strong px-4 py-2.5 text-sm outline-none transition focus:border-accent"
          />
          <button
            type="submit"
            className="rounded-md bg-accent px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-strong"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
