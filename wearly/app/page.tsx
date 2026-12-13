import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import Showcase3D, { ShowcaseOutfit } from "@/components/Showcase3D";
import { API_BASE_URL } from "@/lib/api";

async function getOutfits(): Promise<ShowcaseOutfit[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/outfits/`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const outfits = await getOutfits();
  const featuredOutfits = outfits.slice(0, 6);

  return (
    <main className="min-h-screen bg-[#faf9f7]">
      {/* Hero Section with Interactive 3D Product Showcase */}
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-12 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Editorial Copy, Search & Actions */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gray-500">
              LUXURY OCCASION WEAR RENTAL
            </p>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Wear Designer Style Without Buying It.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
              Rent curated sherwanis, sarees, tuxedos, and evening gowns for
              weddings, parties, and milestone events—delivered dry-cleaned and
              ready to wear.
            </p>

            {/* Quick Search Bar */}
            <form
              action="/search"
              method="GET"
              className="mt-8 flex max-w-lg gap-2.5"
            >
              <input
                type="text"
                name="q"
                placeholder="Search sherwani, saree, tuxedo..."
                className="h-13 flex-1 rounded-full border border-gray-300 bg-white px-5 text-sm text-gray-900 outline-none transition focus:border-black"
              />
              <button
                type="submit"
                className="h-13 rounded-full bg-black px-6 text-sm font-medium text-white transition hover:bg-gray-800"
              >
                Search
              </button>
            </form>

            {/* Primary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/browse"
                className="rounded-full bg-black px-7 py-3.5 text-sm font-medium text-white transition hover:bg-gray-800"
              >
                Explore Collection
              </Link>

              <Link
                href="/about"
                className="rounded-full border border-gray-300 bg-white px-7 py-3.5 text-sm font-medium text-gray-900 transition hover:border-black"
              >
                How It Works
              </Link>
            </div>
          </div>

          {/* Right Column: 3D Animated Product Showcase */}
          <div className="lg:col-span-6">
            <Showcase3D outfits={featuredOutfits} />
          </div>
        </div>
      </section>

      {/* Featured Outfits Grid */}
      <section className="mx-auto max-w-7xl border-t border-gray-200 px-6 py-16">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gray-500">
              CURATED COLLECTION
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
              Featured Outfits
            </h2>
          </div>

          <Link
            href="/browse"
            className="rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-900 transition hover:border-black"
          >
            View All Outfits →
          </Link>
        </div>

        {featuredOutfits.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredOutfits.map((outfit) => (
              <ProductCard key={outfit.id} {...outfit} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-gray-200 bg-white p-12 text-center">
            <p className="text-sm text-gray-500">
              Start the Django backend server on port 8000 to load featured
              outfits.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}