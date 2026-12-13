"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bookingId, setBookingId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!message.trim()) {
      setError("Please enter your message.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#faf9f7]">

      {/* Header */}
      <section className="mx-auto max-w-4xl px-6 pb-10 pt-16 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gray-500 sm:text-sm">
          WEARLY SUPPORT
        </p>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
          Contact Us
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
          Need help with sizing, rental dates, or an existing booking? Send us
          a note and our team will get back to you.
        </p>
      </section>

      {/* Content Grid */}
      <section className="mx-auto max-w-5xl px-6 pb-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-5">

          {/* Left Info Column */}
          <div className="space-y-4 md:col-span-2">

            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                EMAIL SUPPORT
              </p>
              <p className="mt-2 text-base font-semibold text-gray-900">
                support@wearly.in
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Typical response within 4 business hours.
              </p>
            </div>

            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                STUDIO HOURS
              </p>
              <p className="mt-2 text-base font-semibold text-gray-900">
                Mon – Sat, 10:00 AM – 7:00 PM
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Styling consultations & fitting assistance.
              </p>
            </div>

            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                EXISTING BOOKING
              </p>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Include your Booking ID (e.g., <span className="font-medium text-gray-900">WY-2026-XXXX</span>) for faster assistance.
              </p>
              <Link
                href="/bookings"
                className="mt-3 inline-block text-xs font-medium text-black underline underline-offset-4"
              >
                View My Bookings →
              </Link>
            </div>

          </div>

          {/* Right Form Column */}
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 md:col-span-3">

            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-black text-2xl text-white">
                  ✓
                </div>

                <h2 className="mt-6 text-2xl font-semibold text-gray-900">
                  Message Received
                </h2>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                  Thank you, <span className="font-medium text-gray-900">{name}</span>. We have received your message and will reply to{" "}
                  <span className="font-medium text-gray-900">{email}</span> shortly.
                </p>

                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setBookingId("");
                      setMessage("");
                    }}
                    className="rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-900 transition hover:border-black"
                  >
                    Send Another Message
                  </button>

                  <Link
                    href="/browse"
                    className="rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
                  >
                    Browse Outfits
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Booking ID <span className="text-gray-400">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={bookingId}
                    onChange={(e) => setBookingId(e.target.value)}
                    placeholder="WY-2026-1234"
                    className="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how we can help..."
                    className="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-black"
                  />
                </div>

                {error && (
                  <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3">
                    <p className="text-sm font-medium text-red-700">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full rounded-full bg-black px-6 py-4 text-sm font-medium text-white transition hover:bg-gray-800"
                >
                  Send Message
                </button>

              </form>
            )}

          </div>

        </div>
      </section>

    </main>
  );
}