"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { API_BASE_URL, getAuthHeaders, getAuthToken } from "@/lib/api";

interface WishlistOutfit {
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

export default function WishlistPage() {
  const [items, setItems] = useState<WishlistOutfit[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState<number | null>(null);

  const loadWishlist = useCallback(async () => {
    setError("");

    if (!getAuthToken()) {
      setIsLoggedIn(false);
      setLoading(false);
      return;
    }

    setIsLoggedIn(true);
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/wishlist/`, {
        headers: getAuthHeaders(),
      });

      if (response.status === 401) {
        setIsLoggedIn(false);
        setLoading(false);
        return;
      }

      if (!response.ok) {
        throw new Error("Unable to load wishlist.");
      }

      const data: WishlistOutfit[] = await response.json();
      setItems(Array.isArray(data) ? data : []);
    } catch {
      setError(
        "Unable to connect to the server. Make sure Django is running on port 8000."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWishlist();
  }, [loadWishlist]);

  const handleRemove = async (outfitId: number) => {
    setError("");
    setRemovingId(outfitId);

    try {
      const response = await fetch(`${API_BASE_URL}/wishlist/toggle/`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ outfit_id: outfitId }),
      });

      if (!response.ok) {
        setError("Could not remove item from wishlist. Please try again.");
        setRemovingId(null);
        return;
      }

      setItems((prev) => prev.filter((item) => item.id !== outfitId));
    } catch {
      setError("Network error while updating wishlist.");
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <main className="min-h-screen bg-[#faf9f7]">

      {/* Page Header */}
      <section className="mx-auto max-w-7xl px-6 pb-10 pt-16 text-center">

        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gray-500 sm:text-sm">
          WEARLY FAVORITES
        </p>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
          My Wishlist
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
          Outfits you saved for weddings, parties, and upcoming occasions.
        </p>

      </section>


      {/* Wishlist Content */}
      <section className="mx-auto max-w-7xl px-6 pb-20">

        {loading ? (

          <div className="rounded-3xl border border-gray-200 bg-white py-20 text-center shadow-sm">
            <p className="text-sm font-medium text-gray-500">
              Loading your saved outfits...
            </p>
          </div>

        ) : !isLoggedIn ? (

          <div className="mx-auto max-w-md rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm">
            <h2 className="text-2xl font-semibold text-gray-900">
              Sign in to view wishlist
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Log in to your WEARLY account to view and manage your saved styles.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link
                href="/login"
                className="rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
              >
                Log In
              </Link>
              <Link
                href="/signup"
                className="rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-900 transition hover:border-black"
              >
                Sign Up
              </Link>
            </div>
          </div>

        ) : error ? (

          <div className="mx-auto max-w-xl rounded-3xl border border-red-200 bg-red-50 px-6 py-12 text-center">
            <p className="text-sm font-medium text-red-700">{error}</p>
            <button
              type="button"
              onClick={loadWishlist}
              className="mt-5 rounded-full bg-black px-6 py-2.5 text-xs font-medium text-white transition hover:bg-gray-800"
            >
              Try Again
            </button>
          </div>

        ) : items.length > 0 ? (

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {items.map((outfit) => (
              <div
                key={outfit.id}
                className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm"
              >

                {/* Image */}
                <Link
                  href={`/outfit/${outfit.id}`}
                  className="block overflow-hidden bg-gray-100"
                >
                  <img
                    src={outfit.image}
                    alt={outfit.name}
                    className="aspect-[4/5] w-full object-cover transition duration-300 hover:scale-105"
                  />
                </Link>

                {/* Details */}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-widest text-gray-400">
                        {outfit.occasion} · {outfit.category}
                      </p>

                      <Link
                        href={`/outfit/${outfit.id}`}
                        className="mt-2 block text-xl font-semibold text-gray-900 hover:underline"
                      >
                        {outfit.name}
                      </Link>
                    </div>

                    <span className="text-sm text-gray-600">
                      ★ {outfit.rating}
                    </span>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
                    <div>
                      <span className="text-xl font-semibold text-gray-900">
                        ₹{outfit.price}
                      </span>
                      <span className="ml-1 text-sm text-gray-500">/ day</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={removingId === outfit.id}
                        onClick={() => handleRemove(outfit.id)}
                        className="rounded-full border border-gray-300 bg-white px-4 py-2.5 text-xs font-medium text-gray-700 transition hover:border-red-600 hover:text-red-600 disabled:opacity-50"
                      >
                        {removingId === outfit.id ? "Removing..." : "Remove"}
                      </button>

                      <Link
                        href={`/outfit/${outfit.id}`}
                        className="rounded-full bg-black px-5 py-2.5 text-xs font-medium text-white transition hover:bg-gray-800"
                      >
                        Rent
                      </Link>
                    </div>
                  </div>
                </div>

              </div>
            ))}

          </div>

        ) : (

          <div className="py-20 text-center">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-3xl shadow-sm">
              ♡
            </div>

            <h2 className="mt-6 text-2xl font-semibold text-gray-900">
              Your wishlist is empty
            </h2>

            <p className="mx-auto mt-2 max-w-md text-gray-500">
              Save outfits you love while browsing so you can easily compare and
              rent them later.
            </p>

            <Link
              href="/browse"
              className="mt-6 inline-block rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              Browse Outfits
            </Link>

          </div>

        )}

      </section>

    </main>
  );
}