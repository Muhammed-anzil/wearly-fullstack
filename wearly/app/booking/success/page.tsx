"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function BookingSuccessContent() {
  const searchParams = useSearchParams();

  const outfitName =
    searchParams.get("outfit") || "Selected Outfit";

  const size =
    searchParams.get("size") || "Not selected";

  const rentalDate =
    searchParams.get("rentalDate") || "Not selected";

  const returnDate =
    searchParams.get("returnDate") || "Not selected";

  const total =
    Number(searchParams.get("total")) || 0;

  const bookingId =
    searchParams.get("bookingId") || "WY-2026-001";

  return (
    <main className="min-h-screen bg-[#faf9f7] px-6 py-12">

      <div className="mx-auto w-full max-w-2xl">

        {/* Success Header */}
        <div className="text-center">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-black text-3xl font-medium text-white shadow-sm">
            ✓
          </div>

          <p className="mt-8 text-xs font-medium uppercase tracking-[0.3em] text-gray-500">
            WEARLY RENTAL
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
            Booking Confirmed
          </h1>

          <p className="mx-auto mt-4 max-w-md text-gray-500">
            Your outfit has been successfully reserved.
            We hope you enjoy your special moment.
          </p>

        </div>


        {/* Booking Summary Card */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

          {/* Booking ID */}
          <div className="border-b border-gray-200 bg-gray-50 px-6 py-5 sm:px-8">

            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">

              <span className="text-sm text-gray-500">
                Booking ID
              </span>

              <span className="font-semibold tracking-wide text-gray-900">
                {bookingId}
              </span>

            </div>

          </div>


          {/* Details */}
          <div className="space-y-6 p-6 sm:p-8">

            {/* Outfit */}
            <div>

              <p className="text-sm text-gray-500">
                Outfit
              </p>

              <p className="mt-1 text-xl font-semibold text-gray-900">
                {outfitName}
              </p>

            </div>


            {/* Size */}
            <div className="flex items-center justify-between border-t border-gray-100 pt-5">

              <span className="text-gray-500">
                Size
              </span>

              <span className="font-medium text-gray-900">
                {size}
              </span>

            </div>


            {/* Rental Date */}
            <div className="flex items-center justify-between">

              <span className="text-gray-500">
                Rental date
              </span>

              <span className="font-medium text-gray-900">
                {rentalDate}
              </span>

            </div>


            {/* Return Date */}
            <div className="flex items-center justify-between">

              <span className="text-gray-500">
                Return date
              </span>

              <span className="font-medium text-gray-900">
                {returnDate}
              </span>

            </div>


            {/* Total */}
            <div className="border-t border-gray-200 pt-6">

              <div className="flex items-center justify-between">

                <span className="text-lg font-semibold text-gray-900">
                  Total
                </span>

                <span className="text-2xl font-semibold text-gray-900">
                  ₹{total}
                </span>

              </div>

              <p className="mt-1 text-right text-xs text-gray-500">
                Rental amount
              </p>

            </div>

          </div>

        </div>


        {/* Action Buttons */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2">

          <Link
            href="/bookings"
            className="rounded-full bg-black px-6 py-4 text-center text-sm font-medium text-white transition hover:bg-gray-800"
          >
            View My Bookings
          </Link>

          <Link
            href="/browse"
            className="rounded-full border border-gray-300 bg-white px-6 py-4 text-center text-sm font-medium text-gray-900 transition hover:border-black hover:bg-gray-50"
          >
            Browse More Outfits
          </Link>

        </div>

        <div className="mt-4 text-center">
          <Link
            href="/"
            className="text-sm text-gray-500 transition hover:text-gray-900"
          >
            ← Back to Home
          </Link>
        </div>


        {/* Confirmation Note */}
        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 text-center">

          <p className="text-sm font-medium text-gray-900">
            Thank you for choosing WEARLY.
          </p>

          <p className="mt-1 text-xs leading-5 text-gray-500">
            Please keep your booking ID for future reference.
          </p>

        </div>

      </div>

    </main>
  );
}

export default function BookingSuccessPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#faf9f7] px-6 py-20 text-center">
          <p className="text-sm text-gray-500">Loading confirmation...</p>
        </main>
      }
    >
      <BookingSuccessContent />
    </Suspense>
  );
}