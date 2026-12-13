"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { API_BASE_URL, getAuthHeaders, getAuthToken } from "@/lib/api";

interface WearlyUser {
  name: string;
  email: string;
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

function BookingContent() {
  const searchParams = useSearchParams();

  const outfitId = searchParams.get("outfitId") || "";
  const outfitName = searchParams.get("outfit") || "Selected Outfit";
  const size = searchParams.get("size") || "";
  const rentalDate = searchParams.get("rentalDate") || "";
  const returnDate = searchParams.get("returnDate") || "";
  const price = Number(searchParams.get("price")) || 0;
  const days = Number(searchParams.get("days")) || 0;
  const total = Number(searchParams.get("total")) || 0;

  const [user, setUser] = useState<WearlyUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [reservedSlots, setReservedSlots] = useState<AvailabilitySlot[]>([]);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("wearly-user");
    const token = getAuthToken();

    if (savedUser && token) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        setUser(null);
      }
    } else {
      setUser(null);
    }

    const loadAvailability = async () => {
      if (!outfitId) return;
      try {
        const res = await fetch(`${API_BASE_URL}/outfits/${outfitId}/availability/`);
        if (res.ok) {
          const data: AvailabilitySlot[] = await res.json();
          setReservedSlots(Array.isArray(data) ? data : []);
        }
      } catch {
        setReservedSlots([]);
      }
    };

    loadAvailability();
    setAuthChecked(true);
  }, [outfitId]);

  const conflictingSlot =
    size && rentalDate && returnDate
      ? reservedSlots.find(
          (slot) =>
            slot.size === size &&
            datesOverlap(rentalDate, returnDate, slot.rental_date, slot.return_date)
        ) || null
      : null;

  const handleConfirm = async () => {
    setError("");

    if (!user || !getAuthToken()) {
      setError("Please log in or create an account to confirm your booking.");
      return;
    }

    if (!outfitId) {
      setError("Missing outfit ID. Please select your outfit again from Browse.");
      return;
    }

    if (!size || !rentalDate || !returnDate) {
      setError("Please select size, rental date, and return date.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/bookings/`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          outfit_id: Number(outfitId),
          size,
          rental_date: rentalDate,
          return_date: returnDate,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          setError("Your session expired. Please log in again.");
        } else {
          setError(data.error || "Unable to confirm booking.");
        }
        setSubmitting(false);
        return;
      }

      const successUrl =
        `/booking/success?` +
        `outfit=${encodeURIComponent(data.outfit_name || outfitName)}` +
        `&size=${encodeURIComponent(data.size || size)}` +
        `&rentalDate=${encodeURIComponent(data.rental_date || rentalDate)}` +
        `&returnDate=${encodeURIComponent(data.return_date || returnDate)}` +
        `&total=${data.total || total}` +
        `&bookingId=${encodeURIComponent(data.booking_id)}`;

      window.location.href = successUrl;
    } catch {
      setError(
        "Unable to connect to the server. Make sure Django is running on port 8000."
      );
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#faf9f7] px-6 py-12">
      <div className="mx-auto max-w-3xl">

        {/* Back */}
        <Link
          href="/browse"
          className="text-sm text-gray-500 transition hover:text-gray-900"
        >
          ← Back to Browse
        </Link>

        {/* Heading */}
        <div className="mt-10">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gray-500">
            WEARLY RENTAL
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-gray-900">
            Booking Summary
          </h1>

          <p className="mt-3 text-gray-500">
            Review your rental details before confirming.
          </p>
        </div>

        {/* Account Status Banner */}
        {authChecked && (
          <div className="mt-8 rounded-3xl border border-gray-200 bg-white p-5 sm:px-8">
            {user ? (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                    BOOKING FOR
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-900">
                    {user.name}{" "}
                    <span className="font-normal text-gray-500">
                      ({user.email})
                    </span>
                  </p>
                </div>

                <Link
                  href="/profile"
                  className="text-xs font-medium text-gray-700 underline underline-offset-4 hover:text-black"
                >
                  View Account
                </Link>
              </div>
            ) : (
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Sign in required to confirm booking
                  </p>
                  <p className="mt-0.5 text-xs text-gray-500">
                    Log in or create a free WEARLY account to reserve this outfit.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href="/login"
                    className="rounded-full bg-black px-5 py-2 text-xs font-medium text-white transition hover:bg-gray-800"
                  >
                    Log In
                  </Link>

                  <Link
                    href="/signup"
                    className="rounded-full border border-gray-300 bg-white px-5 py-2 text-xs font-medium text-gray-900 transition hover:border-black"
                  >
                    Sign Up
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Booking Card */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-gray-200 bg-white">
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h2 className="text-xl font-semibold text-gray-900">
                {outfitName}
              </h2>

              {authChecked && size && rentalDate && returnDate && (
                conflictingSlot ? (
                  <span className="rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-xs font-medium text-red-700">
                    Unavailable for selected dates
                  </span>
                ) : (
                  <span className="rounded-full border border-green-200 bg-green-50 px-3.5 py-1 text-xs font-medium text-green-700">
                    ✓ Available
                  </span>
                )
              )}
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Size</span>
                <span className="font-medium text-gray-900">
                  {size || "Not selected"}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-500">Rental date</span>
                <span className="font-medium text-gray-900">
                  {rentalDate || "Not selected"}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-500">Return date</span>
                <span className="font-medium text-gray-900">
                  {returnDate || "Not selected"}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-500">Rental duration</span>
                <span className="font-medium text-gray-900">
                  {days} {days === 1 ? "day" : "days"}
                </span>
              </div>
            </div>

            {reservedSlots.length > 0 && (
              <div className="mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Reserved Dates for This Outfit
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
          </div>

          {/* Price Breakdown */}
          <div className="border-t border-gray-200 bg-gray-50 p-6 sm:p-8">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-500">Price per day</span>
                <span className="font-medium text-gray-900">₹{price}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">
                  {price} × {days} days
                </span>
                <span className="font-medium text-gray-900">₹{total}</span>
              </div>

              <div className="mt-4 border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-gray-900">
                    Total
                  </span>
                  <span className="text-2xl font-semibold text-gray-900">
                    ₹{total}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Date Conflict Warning */}
        {conflictingSlot && (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4">
            <p className="text-sm font-medium text-amber-900">
              Size {size} is already reserved from{" "}
              <strong>{conflictingSlot.rental_date}</strong> to{" "}
              <strong>{conflictingSlot.return_date}</strong>.
            </p>
            <p className="mt-1 text-xs text-amber-800">
              Go back to select non-overlapping dates or pick a different size.
            </p>
          </div>
        )}

        {/* Validation Error */}
        {error && (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4">
            <p className="text-sm font-medium text-red-700">{error}</p>
          </div>
        )}

        {/* Confirm Button */}
        <button
          onClick={handleConfirm}
          disabled={Boolean(conflictingSlot) || submitting}
          className={`mt-8 w-full rounded-full px-6 py-4 text-sm font-medium transition ${
            conflictingSlot || submitting
              ? "cursor-not-allowed bg-gray-300 text-gray-600"
              : "bg-black text-white hover:bg-gray-800"
          }`}
        >
          {submitting
            ? "Confirming Reservation..."
            : conflictingSlot
              ? "Selected Dates Unavailable"
              : user
                ? "Confirm Booking"
                : "Log In to Confirm Booking"}
        </button>

        <p className="mt-4 text-center text-xs leading-5 text-gray-500">
          By confirming, you agree to the WEARLY rental terms.
        </p>

      </div>
    </main>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#faf9f7] px-6 py-20 text-center">
          <p className="text-sm text-gray-500">Loading booking details...</p>
        </main>
      }
    >
      <BookingContent />
    </Suspense>
  );
}