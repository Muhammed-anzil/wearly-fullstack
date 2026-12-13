import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#faf9f7]">

      {/* Header */}
      <section className="mx-auto max-w-4xl px-6 pb-12 pt-16 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gray-500 sm:text-sm">
          ABOUT WEARLY
        </p>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
          Luxury Occasion Wear, Made Effortless
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
          WEARLY lets you wear designer ethnic, formal, and celebration outfits
          for weddings, receptions, and milestone events—without paying full
          retail prices for a single wear.
        </p>
      </section>

      {/* Three Pillars */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
              01 · CURATED STYLE
            </p>
            <h2 className="mt-3 text-xl font-semibold text-gray-900">
              Handpicked Collections
            </h2>
            <p className="mt-3 text-sm leading-6 text-gray-600">
              Every outfit in our catalog is selected for craftsmanship, modern
              silhouettes, and camera-ready detailing across occasions.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
              02 · HYGIENE FIRST
            </p>
            <h2 className="mt-3 text-xl font-semibold text-gray-900">
              Studio Cleaned & Ready
            </h2>
            <p className="mt-3 text-sm leading-6 text-gray-600">
              Each garment undergoes professional eco-dry cleaning, steam
              finishing, and quality inspection before every rental dispatch.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
              03 · FLEXIBLE RENTALS
            </p>
            <h2 className="mt-3 text-xl font-semibold text-gray-900">
              Simple Day-Based Pricing
            </h2>
            <p className="mt-3 text-sm leading-6 text-gray-600">
              Choose your size, pick your exact rental and return dates, and pay
              transparent daily rates with zero hidden charges.
            </p>
          </div>

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-4xl px-6 pb-20">
        <div className="rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm sm:p-12">
          <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
            Ready to find your next look?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
            Explore our latest collection or reach out to our styling team for
            sizing help.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/browse"
              className="rounded-full bg-black px-7 py-3.5 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              Browse Outfits
            </Link>

            <Link
              href="/contact"
              className="rounded-full border border-gray-300 bg-white px-7 py-3.5 text-sm font-medium text-gray-900 transition hover:border-black"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}