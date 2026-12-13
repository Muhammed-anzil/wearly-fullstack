"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { API_BASE_URL, getAuthHeaders, getAuthToken } from "@/lib/api";

interface BookingItem {
  id: number;
  booking_id: string;
  outfit_id: number;
  outfit_name: string;
  size: string;
  rental_date: string;
  return_date: string;
  days: number;
  price_per_day: number;
  total: number;
  status: string;
  booked_at: string;
  booked_at_display: string;
}

type StatusFilter = "All" | "Confirmed" | "Cancelled";

export default function BookingsPage() {
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<StatusFilter>("All");
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const loadBookings = useCallback(async () => {
    setError("");

    if (!getAuthToken()) {
      setIsLoggedIn(false);
      setLoading(false);
      return;
    }

    setIsLoggedIn(true);
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/bookings/`, {
        headers: getAuthHeaders(),
      });

      if (response.status === 401) {
        setIsLoggedIn(false);
        setLoading(false);
        return;
      }

      if (!response.ok) {
        throw new Error("Unable to load bookings.");
      }

      const data: BookingItem[] = await response.json();
      setBookings(Array.isArray(data) ? data : []);
    } catch {
      setError(
        "Unable to connect to the server. Make sure Django is running on port 8000."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const handleCancelBooking = async (bookingId: string) => {
    setError("");
    setCancellingId(bookingId);

    try {
      const response = await fetch(
        `${API_BASE_URL}/bookings/${encodeURIComponent(bookingId)}/cancel/`,
        {
          method: "PATCH",
          headers: getAuthHeaders(),
        }
      );

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setError(data.error || "Failed to cancel booking.");
        setCancellingId(null);
        return;
      }

      setBookings((prev) =>
        prev.map((item) =>
          item.booking_id === bookingId
            ? { ...item, status: "Cancelled" }
            : item
        )
      );
      setConfirmCancelId(null);
    } catch {
      setError("Network error while cancelling booking. Please try again.");
    } finally {
      setCancellingId(null);
    }
  };

  const confirmedCount = bookings.filter(
    (b) => (b.status || "Confirmed") === "Confirmed"
  ).length;

  const cancelledCount = bookings.filter(
    (b) => b.status === "Cancelled"
  ).length;

  const filteredBookings = bookings.filter((booking) => {
    const currentStatus = booking.status || "Confirmed";
    if (filter === "All") return true;
    return currentStatus === filter;
  });

  return (
    <main className="min-h-screen bg-[#faf9f7]">

      {/* Page Header */}
      <section className="mx-auto max-w-4xl px-6 pb-8 pt-16 text-center">

        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gray-500 sm:text-sm">
          WEARLY RENTAL
        </p>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
          My Bookings
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
          Track, manage, or cancel your outfit rentals.
        </p>

        {/* Status Filter Tabs */}
        {!loading && isLoggedIn && bookings.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {(
              [
                { label: "All", count: bookings.length },
                { label: "Confirmed", count: confirmedCount },
                { label: "Cancelled", count: cancelledCount },
              ] as { label: StatusFilter; count: number }[]
            ).map((tab) => (
              <button
                key={tab.label}
                type="button"
                onClick={() => setFilter(tab.label)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                  filter === tab.label
                    ? "bg-black text-white"
                    : "border border-gray-300 bg-white text-gray-700 hover:border-black"
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
        )}

      </section>


      {/* Bookings Content */}
      <section className="mx-auto max-w-4xl px-6 pb-20">

        {loading ? (

          <div className="rounded-3xl border border-gray-200 bg-white py-20 text-center shadow-sm">
            <p className="text-sm font-medium text-gray-500">
              Loading your bookings...
            </p>
          </div>

        ) : !isLoggedIn ? (

          <div className="mx-auto max-w-md rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm">
            <h2 className="text-2xl font-semibold text-gray-900">
              Sign in to view bookings
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Log in to your WEARLY account to view or manage your reservations.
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

          <div className="rounded-3xl border border-red-200 bg-red-50 px-6 py-12 text-center">
            <p className="text-sm font-medium text-red-700">{error}</p>
            <button
              type="button"
              onClick={loadBookings}
              className="mt-5 rounded-full bg-black px-6 py-2.5 text-xs font-medium text-white transition hover:bg-gray-800"
            >
              Try Again
            </button>
          </div>

        ) : bookings.length > 0 ? (

          filteredBookings.length > 0 ? (

            <div className="space-y-6">

              {filteredBookings.map((booking) => {
                const status = booking.status || "Confirmed";
                const isCancelled = status === "Cancelled";

                return (
                  <div
                    key={booking.booking_id}
                    className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm"
                  >

                    {/* Top Bar: Booking ID & Status */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-gray-50 px-6 py-4 sm:px-8">

                      <div>
                        <span className="text-xs uppercase tracking-wider text-gray-400">
                          Booking ID
                        </span>
                        <p className="font-semibold text-gray-900">
                          {booking.booking_id}
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        {booking.booked_at_display && (
                          <span className="text-xs text-gray-500">
                            Booked on {booking.booked_at_display}
                          </span>
                        )}

                        <span
                          className={`rounded-full px-3.5 py-1 text-xs font-medium ${
                            isCancelled
                              ? "border border-red-200 bg-red-50 text-red-700"
                              : "bg-black text-white"
                          }`}
                        >
                          {status}
                        </span>
                      </div>

                    </div>


                    {/* Booking Details */}
                    <div className="p-6 sm:p-8">

                      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

                        <div>
                          <Link
                            href={`/outfit/${booking.outfit_id}`}
                            className="text-xl font-semibold text-gray-900 hover:underline"
                          >
                            {booking.outfit_name}
                          </Link>

                          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
                            <span>
                              Size:{" "}
                              <strong className="font-medium text-gray-900">
                                {booking.size}
                              </strong>
                            </span>

                            <span>
                              Duration:{" "}
                              <strong className="font-medium text-gray-900">
                                {booking.days}{" "}
                                {booking.days === 1 ? "day" : "days"}
                              </strong>
                            </span>
                          </div>

                          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
                            <span>
                              Rental:{" "}
                              <strong className="font-medium text-gray-900">
                                {booking.rental_date}
                              </strong>
                            </span>

                            <span>
                              Return:{" "}
                              <strong className="font-medium text-gray-900">
                                {booking.return_date}
                              </strong>
                            </span>
                          </div>
                        </div>


                        {/* Total Price & Cancel Action */}
                        <div className="flex flex-col items-start justify-between gap-3 border-t border-gray-100 pt-4 sm:items-end sm:border-t-0 sm:pt-0 sm:text-right">
                          <div>
                            <p className="text-xs uppercase tracking-wider text-gray-400">
                              Total Amount
                            </p>
                            <p className="mt-1 text-2xl font-semibold text-gray-900">
                              ₹{booking.total}
                            </p>
                          </div>

                          {!isCancelled && confirmCancelId !== booking.booking_id && (
                            <button
                              type="button"
                              onClick={() =>
                                setConfirmCancelId(booking.booking_id)
                              }
                              className="rounded-full border border-gray-300 bg-white px-4 py-2 text-xs font-medium text-gray-700 transition hover:border-red-600 hover:text-red-600"
                            >
                              Cancel Booking
                            </button>
                          )}
                        </div>

                      </div>

                      {/* Inline Cancel Confirmation */}
                      {!isCancelled && confirmCancelId === booking.booking_id && (
                        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 sm:flex-row sm:items-center">
                          <p className="text-sm font-medium text-red-800">
                            Cancel this reservation? This action cannot be undone.
                          </p>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              disabled={cancellingId === booking.booking_id}
                              onClick={() =>
                                handleCancelBooking(booking.booking_id)
                              }
                              className="rounded-full bg-red-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-red-700 disabled:bg-red-300"
                            >
                              {cancellingId === booking.booking_id
                                ? "Cancelling..."
                                : "Yes, Cancel"}
                            </button>

                            <button
                              type="button"
                              onClick={() => setConfirmCancelId(null)}
                              className="rounded-full border border-gray-300 bg-white px-4 py-2 text-xs font-medium text-gray-700 transition hover:border-black"
                            >
                              Keep Booking
                            </button>
                          </div>
                        </div>
                      )}

                    </div>

                  </div>
                );
              })}

            </div>

          ) : (

            <div className="rounded-3xl border border-gray-200 bg-white py-16 text-center shadow-sm">
              <p className="text-lg font-semibold text-gray-900">
                No {filter.toLowerCase()} bookings
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Switch filter tabs above to view your other reservations.
              </p>
            </div>

          )

        ) : (

          <div className="py-20 text-center">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-3xl shadow-sm">
              📋
            </div>

            <h2 className="mt-6 text-2xl font-semibold text-gray-900">
              No bookings yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-gray-500">
              When you reserve an outfit, your booking details will appear here.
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