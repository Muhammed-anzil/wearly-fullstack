"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { API_BASE_URL, getAuthHeaders, getAuthToken } from "@/lib/api";

interface OutfitDetail {
  id: number;
  name: string;
  category: string;
  occasion: string;
  price: number;
  rating: number;
  sizes: string[];
  image: string;
  description: string;
}

interface AvailabilitySlot {
  booking_id: string;
  size: string;
  rental_date: string;
  return_date: string;
}

function datesOverlap(
  startAStr: string,
  endAStr: string,
  startBStr: string,
  endBStr: string
): boolean {
  const startA = new Date(startAStr);
  const endA = new Date(endAStr);
  const startB = new Date(startBStr);
  const endB = new Date(endBStr);

  if (
    Number.isNaN(startA.getTime()) ||
    Number.isNaN(endA.getTime()) ||
    Number.isNaN(startB.getTime()) ||
    Number.isNaN(endB.getTime())
  ) {
    return false;
  }

  startA.setHours(0, 0, 0, 0);
  endA.setHours(0, 0, 0, 0);
  startB.setHours(0, 0, 0, 0);
  endB.setHours(0, 0, 0, 0);

  return startA <= endB && endA >= startB;
}

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params?.id;

  const [outfit, setOutfit] = useState<OutfitDetail | null>(null);
  const [reservedSlots, setReservedSlots] = useState<AvailabilitySlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");

  const [selectedSize, setSelectedSize] = useState("");
  const [rentalDate, setRentalDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [formError, setFormError] = useState("");
  const [wishlistNotice, setWishlistNotice] = useState("");

  useEffect(() => {
    if (!id) return;

    const loadDetails = async () => {
      setLoading(true);
      setFetchError("");

      try {
        const [outfitRes, availRes] = await Promise.all([
          fetch(`${API_BASE_URL}/outfits/${id}/`),
          fetch(`${API_BASE_URL}/outfits/${id}/availability/`),
        ]);

        if (!outfitRes.ok) {
          throw new Error("Outfit not found.");
        }

        const outfitData: OutfitDetail = await outfitRes.json();
        setOutfit(outfitData);

        if (Array.isArray(outfitData.sizes) && outfitData.sizes.length > 0) {
          setSelectedSize(outfitData.sizes[0]);
        }

        if (availRes.ok) {
          const availData: AvailabilitySlot[] = await availRes.json();
          setReservedSlots(Array.isArray(availData) ? availData : []);
        }
      } catch {
        setFetchError(
          "Unable to load outfit details. Make sure Django is running on port 8000."
        );
      } finally {
        setLoading(false);
      }
    };

    loadDetails();
  }, [id]);

  // Calculate rental days and total price
  let days = 0;
  if (rentalDate && returnDate) {
    const start = new Date(rentalDate);
    const end = new Date(returnDate);
    if (!Number.isNaN(start.getTime()) && !Number.isNaN(end.getTime())) {
      start.setHours(0, 0, 0, 0);
      end.setHours(0, 0, 0, 0);
      if (end >= start) {
        days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
      }
    }
  }

  const total = outfit ? outfit.price * days : 0;

  const conflictingSlot =
    selectedSize && rentalDate && returnDate
      ? reservedSlots.find(
          (slot) =>
            slot.size === selectedSize &&
            datesOverlap(rentalDate, returnDate, slot.rental_date, slot.return_date)
        ) || null
      : null;

  const handleToggleWishlist = async () => {
    if (!outfit) return;

    if (!getAuthToken()) {
      setWishlistNotice("Please log in to save outfits to your wishlist.");
      setTimeout(() => setWishlistNotice(""), 3000);
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/wishlist/toggle/`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ outfit_id: outfit.id }),
      });

      if (res.ok) {
        const data = await res.json();
        setWishlistNotice(
          data.wishlisted ? "Saved to your wishlist." : "Removed from wishlist."
        );
        setTimeout(() => setWishlistNotice(""), 3000);
      }
    } catch {
      setWishlistNotice("Could not update wishlist right now.");
      setTimeout(() => setWishlistNotice(""), 3000);
    }
  };

  const handleProceedToBooking = () => {
    setFormError("");
    if (!outfit) return;

    if (!selectedSize) {
      setFormError("Please select a size.");
      return;
    }

    if (!rentalDate || !returnDate) {
      setFormError("Please select both rental and return dates.");
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const start = new Date(rentalDate);
    const end = new Date(returnDate);
    start.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);

    if (start < today) {
      setFormError("Rental date cannot be in the past.");
      return;
    }

    if (end < start) {
      setFormError("Return date cannot be before the rental date.");
      return;
    }

    if (conflictingSlot) {
      setFormError(
        `Size ${selectedSize} is already reserved from ${conflictingSlot.rental_date} to ${conflictingSlot.return_date}.`
      );
      return;
    }

    const bookingUrl =
      `/booking?outfitId=${outfit.id}` +
      `&outfit=${encodeURIComponent(outfit.name)}` +
      `&size=${encodeURIComponent(selectedSize)}` +
      `&rentalDate=${encodeURIComponent(rentalDate)}` +
      `&returnDate=${encodeURIComponent(returnDate)}` +
      `&price=${outfit.price}` +
      `&days=${days}` +
      `&total=${total}`;

    router.push(bookingUrl);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#faf9f7] px-6 py-20 text-center">
        <p className="text-sm text-gray-500">Loading outfit details...</p>
      </main>
    );
  }

  if (fetchError || !outfit) {
    return (
      <main className="min-h-screen bg-[#faf9f7] px-6 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">
          Outfit Unavailable
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          {fetchError || "This outfit could not be found."}
        </p>
        <Link
          href="/browse"
          className="mt-6 inline-block rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
        >
          Back to Browse
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#faf9f7] px-6 py-12">
      <div className="mx-auto max-w-6xl">

        <Link
          href="/browse"
          className="text-sm text-gray-500 transition hover:text-gray-900"
        >
          ← Back to Browse
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2">

          {/* Left: Outfit Image */}
          <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
            <img
              src={outfit.image}
              alt={outfit.name}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          {/* Right: Details & Rental Selector */}
          <div className="flex flex-col justify-between rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-400">
                  {outfit.occasion} · {outfit.category}
                </p>

                <span className="text-sm font-medium text-gray-700">
                  ★ {outfit.rating}
                </span>
              </div>

              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                {outfit.name}
              </h1>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-2xl font-semibold text-gray-900">
                  ₹{outfit.price}
                </span>
                <span className="text-sm text-gray-500">/ day</span>
              </div>

              {outfit.description && (
                <p className="mt-4 text-sm leading-6 text-gray-600">
                  {outfit.description}
                </p>
              )}

              {/* Size Selector */}
              <div className="mt-8">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Select Size
                </label>

                <div className="mt-3 flex flex-wrap gap-2.5">
                  {(outfit.sizes || []).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`h-11 min-w-[3rem] rounded-full px-4 text-sm font-medium transition ${
                        selectedSize === sz
                          ? "bg-black text-white"
                          : "border border-gray-300 bg-white text-gray-800 hover:border-black"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Date Pickers */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Rental Date
                  </label>
                  <input
                    type="date"
                    value={rentalDate}
                    onChange={(e) => setRentalDate(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Return Date
                  </label>
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-black"
                  />
                </div>
              </div>

              {/* Live Price Estimate */}
              {days > 0 && (
                <div className="mt-6 flex items-center justify-between rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4">
                  <span className="text-sm text-gray-600">
                    ₹{outfit.price} × {days} {days === 1 ? "day" : "days"}
                  </span>
                  <span className="text-lg font-semibold text-gray-900">
                    ₹{total}
                  </span>
                </div>
              )}

              {/* Existing Reserved Dates */}
              {reservedSlots.length > 0 && (
                <div className="mt-5 rounded-2xl border border-gray-200 bg-gray-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Currently Reserved Dates
                  </p>
                  <ul className="mt-2 space-y-1 text-xs text-gray-600">
                    {reservedSlots.map((slot) => (
                      <li key={slot.booking_id}>
                        Size <strong className="text-gray-900">{slot.size}</strong>:{" "}
                        {slot.rental_date} to {slot.return_date}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {conflictingSlot && (
                <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3">
                  <p className="text-xs font-medium text-amber-900">
                    Size {selectedSize} is already booked from{" "}
                    <strong>{conflictingSlot.rental_date}</strong> to{" "}
                    <strong>{conflictingSlot.return_date}</strong>.
                  </p>
                </div>
              )}

              {formError && (
                <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3">
                  <p className="text-sm font-medium text-red-700">{formError}</p>
                </div>
              )}

              {wishlistNotice && (
                <p className="mt-4 text-xs font-medium text-gray-700">
                  ♡ {wishlistNotice}
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleProceedToBooking}
                disabled={Boolean(conflictingSlot)}
                className={`flex-1 rounded-full px-6 py-4 text-sm font-medium transition ${
                  conflictingSlot
                    ? "cursor-not-allowed bg-gray-300 text-gray-600"
                    : "bg-black text-white hover:bg-gray-800"
                }`}
              >
                {conflictingSlot ? "Dates Unavailable" : "Rent This Outfit"}
              </button>

              <button
                type="button"
                onClick={handleToggleWishlist}
                className="rounded-full border border-gray-300 bg-white px-6 py-4 text-sm font-medium text-gray-900 transition hover:border-black"
              >
                ♡ Save
              </button>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}