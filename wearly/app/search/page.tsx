import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { API_BASE_URL } from "@/lib/api";

interface SearchPageProps {
  searchParams: Promise<{
    q?: string;
  }>;
}

interface OutfitItem {
  id: number;
  name: string;
  category: string;
  occasion: string;
  price: number;
  rating: number;
  sizes: string[];
  image: string;
  description?: string;
}

export default async function SearchPage({
  searchParams,
}: SearchPageProps) {
  const params = await searchParams;
  const query = params.q?.trim() || "";

  let results: OutfitItem[] = [];
  let fetchError = false;

  try {
    const url = query
      ? `${API_BASE_URL}/outfits/?q=${encodeURIComponent(query)}`
      : `${API_BASE_URL}/outfits/`;

    const response = await fetch(url, { cache: "no-store" });

    if (response.ok) {
      const data = await response.json();
      results = Array.isArray(data) ? data : [];
    } else {
      fetchError = true;
    }
  } catch {
    fetchError = true;
  }

  return (
    <main className="min-h-screen bg-[#faf9f7]">

      {/* Header */}
      <section className="mx-auto max-w-7xl px-6 pb-10 pt-16">

        <p className="text-center text-xs font-medium uppercase tracking-[0.3em] text-gray-500">
          WEARLY SEARCH
        </p>

        <h1 className="mt-4 text-center text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
          Search Outfits
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-gray-500">
          Find the perfect outfit for your special occasion.
        </p>

      </section>


      {/* Search Box */}
      <section className="mx-auto max-w-3xl px-6">

        <form
          action="/search"
          method="GET"
          className="flex gap-3"
        >

          <input
            type="text"
            name="q"
            defaultValue={query}
            placeholder="Search sherwani, saree, tuxedo..."
            className="h-14 flex-1 rounded-full border border-gray-300 bg-white px-6 text-sm outline-none transition focus:border-black"
          />

          <button
            type="submit"
            className="h-14 rounded-full bg-black px-7 text-sm font-medium text-white transition hover:bg-gray-800"
          >
            Search
          </button>

        </form>

      </section>


      {/* Results */}
      <section className="mx-auto max-w-7xl px-6 py-14">

        {query && (
          <div className="mb-8">

            <p className="text-sm text-gray-500">
              Search results for
            </p>

            <h2 className="mt-1 text-2xl font-semibold text-gray-900">
              "{query}"
            </h2>

          </div>
        )}


        {/* Backend Connection Error */}
        {fetchError && (
          <div className="rounded-3xl border border-red-200 bg-red-50 px-6 py-12 text-center">
            <h2 className="text-xl font-semibold text-red-800">
              Unable to connect to server
            </h2>
            <p className="mt-2 text-sm text-red-700">
              Make sure your Django backend is running on port 8000.
            </p>
          </div>
        )}


        {/* No Results */}
        {!fetchError && results.length === 0 && (
          <div className="rounded-3xl border border-gray-200 bg-white px-6 py-16 text-center">

            <div className="text-4xl">
              🔍
            </div>

            <h2 className="mt-4 text-2xl font-semibold text-gray-900">
              No outfits found
            </h2>

            <p className="mt-2 text-gray-500">
              Try searching for sherwani, saree, tuxedo or another outfit.
            </p>

            <Link
              href="/browse"
              className="mt-6 inline-block rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              Browse All Outfits
            </Link>

          </div>
        )}


        {/* Results Grid */}
        {!fetchError && results.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((outfit) => (
              <ProductCard
                key={outfit.id}
                {...outfit}
              />
            ))}
          </div>
        )}

      </section>

    </main>
  );
}