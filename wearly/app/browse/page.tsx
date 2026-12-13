"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { API_BASE_URL } from "@/lib/api";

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

type SortOption = "featured" | "price-asc" | "price-desc" | "rating-desc";

function BrowseContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Supports both ?q= and ?search=
  const searchQuery =
    searchParams.get("q") ||
    searchParams.get("search") ||
    "";

  const [outfits, setOutfits] = useState<OutfitItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSize, setSelectedSize] = useState("All");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const categories = [
    "All",
    "Wedding",
    "Party",
    "Formal",
    "Festival",
  ];

  const sizes = ["All", "S", "M", "L", "XL"];

  const loadOutfits = useCallback(async () => {
    setLoading(true);
    setFetchError("");

    try {
      const response = await fetch(`${API_BASE_URL}/outfits/`);

      if (!response.ok) {
        throw new Error("Failed to load outfits from server.");
      }

      const data: OutfitItem[] = await response.json();
      setOutfits(Array.isArray(data) ? data : []);
    } catch {
      setFetchError(
        "Unable to load outfits from Django. Make sure the backend server is running on port 8000."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOutfits();
  }, [loadOutfits]);

  const hasActiveFilters =
    selectedCategory !== "All" ||
    selectedSize !== "All" ||
    sortBy !== "featured" ||
    searchQuery.trim() !== "";

  const handleClearFilters = () => {
    setSelectedCategory("All");
    setSelectedSize("All");
    setSortBy("featured");
    if (searchQuery) {
      router.push("/browse");
    }
  };

  const filteredOutfits = outfits.filter((outfit) => {
    // Category filter
    const matchesCategory =
      selectedCategory === "All" ||
      outfit.occasion.toLowerCase() ===
        selectedCategory.toLowerCase();

    // Size filter
    const matchesSize =
      selectedSize === "All" ||
      (Array.isArray(outfit.sizes) &&
        outfit.sizes.includes(selectedSize));

    // Search filter
    const searchText = searchQuery.trim().toLowerCase();

    const matchesSearch =
      searchText === "" ||
      outfit.name.toLowerCase().includes(searchText) ||
      outfit.category.toLowerCase().includes(searchText) ||
      outfit.occasion.toLowerCase().includes(searchText);

    return matchesCategory && matchesSize && matchesSearch;
  });

  const sortedOutfits = [...filteredOutfits].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "rating-desc") return (b.rating || 0) - (a.rating || 0);
    return 0;
  });

  return (
    <main className="min-h-screen bg-[#faf9f7]">

      {/* Page Header */}
      <section className="mx-auto max-w-7xl px-6 pb-10 pt-16 text-center">

        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gray-500 sm:text-sm">
          WEARLY COLLECTION
        </p>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
          Browse Outfits
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
          Find the perfect look for weddings, parties,
          photoshoots and special occasions.
        </p>

      </section>


      {/* Search Result */}
      {searchQuery && (
        <section className="mx-auto max-w-7xl px-6 pb-5">

          <p className="text-sm text-gray-500">
            Search results for{" "}
            <span className="font-medium text-gray-900">
              "{searchQuery}"
            </span>
          </p>

        </section>
      )}


      {/* Category Filters */}
      <section className="mx-auto max-w-7xl px-6">

        <div className="flex gap-3 overflow-x-auto pb-5">

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition ${
                selectedCategory === category
                  ? "bg-black text-white"
                  : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Size Filter, Sort & Result Count Bar */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-y border-gray-200 py-4 sm:flex-row sm:items-center">

          {/* Size Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Size:
            </span>

            {sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  selectedSize === size
                    ? "bg-black text-white"
                    : "border border-gray-300 bg-white text-gray-700 hover:border-black"
                }`}
              >
                {size}
              </button>
            ))}
          </div>

          {/* Sort Dropdown & Reset */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs text-gray-500">
              {sortedOutfits.length}{" "}
              {sortedOutfits.length === 1 ? "outfit" : "outfits"}
            </span>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort outfits"
              className="rounded-full border border-gray-300 bg-white px-4 py-2 text-xs font-medium text-gray-800 outline-none transition focus:border-black"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Highest Rated</option>
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="rounded-full border border-gray-300 bg-white px-4 py-2 text-xs font-medium text-gray-700 transition hover:border-black hover:text-black"
              >
                Clear Filters
              </button>
            )}
          </div>

        </div>

      </section>


      {/* Outfit Grid */}
      <section className="mx-auto max-w-7xl px-6 pb-20">

        {loading ? (

          <div className="rounded-3xl border border-gray-200 bg-white py-20 text-center">
            <p className="text-sm font-medium text-gray-500">
              Loading collection from server...
            </p>
          </div>

        ) : fetchError ? (

          <div className="rounded-3xl border border-red-200 bg-red-50 px-6 py-16 text-center">
            <h2 className="text-xl font-semibold text-red-800">
              Connection Error
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm text-red-700">
              {fetchError}
            </p>

            <button
              type="button"
              onClick={loadOutfits}
              className="mt-6 rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              Try Again
            </button>
          </div>

        ) : sortedOutfits.length > 0 ? (

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {sortedOutfits.map((outfit) => (
              <ProductCard
                key={outfit.id}
                {...outfit}
              />
            ))}

          </div>

        ) : (

          <div className="rounded-3xl border border-gray-200 bg-white py-20 text-center">

            <h2 className="text-2xl font-semibold text-gray-900">
              No outfits found
            </h2>

            <p className="mt-2 text-gray-500">
              Try adjusting your category, size, or search filters.
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-6 rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
              >
                Reset All Filters
              </button>
            )}

          </div>

        )}

      </section>

    </main>
  );
}

export default function BrowsePage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#faf9f7] px-6 py-20 text-center">
          <p className="text-sm text-gray-500">Loading collection...</p>
        </main>
      }
    >
      <BrowseContent />
    </Suspense>
  );
}