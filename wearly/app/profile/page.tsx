"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { API_BASE_URL, getAuthHeaders, getAuthToken } from "@/lib/api";

interface WearlyUser {
  id?: number;
  name: string;
  email: string;
}

interface ApiBooking {
  booking_id: string;
  status: string;
}

export default function ProfilePage() {
  const [user, setUser] = useState<WearlyUser | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const [savingName, setSavingName] = useState(false);
  const [savedNotice, setSavedNotice] = useState("");
  const [error, setError] = useState("");
  const [activeBookingsCount, setActiveBookingsCount] = useState(0);
  const [totalBookingsCount, setTotalBookingsCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  useEffect(() => {
    const loadProfileData = async () => {
      const token = getAuthToken();
      if (!token) {
        setUser(null);
        setLoaded(true);
        return;
      }

      try {
        const headers = getAuthHeaders();
        const [profileRes, bookingsRes, wishlistRes] = await Promise.all([
          fetch(`${API_BASE_URL}/profile/`, { headers }),
          fetch(`${API_BASE_URL}/bookings/`, { headers }),
          fetch(`${API_BASE_URL}/wishlist/`, { headers }),
        ]);

        if (profileRes.status === 401) {
          localStorage.removeItem("wearly-user");
          localStorage.removeItem("wearly-token");
          setUser(null);
          setLoaded(true);
          return;
        }

        if (profileRes.ok) {
          const profileData: WearlyUser = await profileRes.json();
          setUser(profileData);
          setNameInput(profileData.name || "");
          localStorage.setItem("wearly-user", JSON.stringify(profileData));
        }

        if (bookingsRes.ok) {
          const bookingsData: ApiBooking[] = await bookingsRes.json();
          if (Array.isArray(bookingsData)) {
            setTotalBookingsCount(bookingsData.length);
            const active = bookingsData.filter(
              (b) => (b.status || "Confirmed") === "Confirmed"
            ).length;
            setActiveBookingsCount(active);
          }
        }

        if (wishlistRes.ok) {
          const wishlistData = await wishlistRes.json();
          if (Array.isArray(wishlistData)) {
            setWishlistCount(wishlistData.length);
          }
        }
      } catch {
        setError(
          "Unable to sync account details. Make sure Django is running on port 8000."
        );
      } finally {
        setLoaded(true);
      }
    };

    loadProfileData();
  }, []);

  const handleSaveName = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!user || !nameInput.trim()) return;

    setSavingName(true);

    try {
      const response = await fetch(`${API_BASE_URL}/profile/`, {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify({ name: nameInput.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Unable to update profile name.");
        setSavingName(false);
        return;
      }

      const updatedUser: WearlyUser = {
        ...user,
        name: data.name || nameInput.trim(),
      };

      setUser(updatedUser);
      localStorage.setItem("wearly-user", JSON.stringify(updatedUser));
      window.dispatchEvent(new Event("storage"));

      setEditingName(false);
      setSavedNotice("Profile name updated.");
      setTimeout(() => setSavedNotice(""), 3000);
    } catch {
      setError("Network error while updating name.");
    } finally {
      setSavingName(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("wearly-user");
    localStorage.removeItem("wearly-token");
    window.location.href = "/login";
  };

  if (!loaded) {
    return (
      <main className="min-h-screen bg-[#faf9f7] px-6 py-20 text-center">
        <p className="text-sm text-gray-500">Loading profile...</p>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-[#faf9f7] px-6 py-20">
        <div className="mx-auto max-w-md rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gray-500">
            WEARLY ACCOUNT
          </p>

          <h1 className="mt-3 text-2xl font-semibold text-gray-900">
            You are not logged in
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Sign in to view your account details, rental summary, and saved
            outfits.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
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
              Create Account
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const initial = user.name.charAt(0).toUpperCase();

  return (
    <main className="min-h-screen bg-[#faf9f7]">

      {/* Header */}
      <section className="mx-auto max-w-4xl px-6 pb-10 pt-16 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gray-500 sm:text-sm">
          WEARLY MEMBER
        </p>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
          My Account
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-base text-gray-600">
          Manage your personal details and jump to your rentals or saved styles.
        </p>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-4xl space-y-6 px-6 pb-20">

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4">
            <p className="text-sm font-medium text-red-700">{error}</p>
          </div>
        )}

        {/* Profile Card */}
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black text-2xl font-semibold text-white">
                {initial}
              </div>

              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {user.name}
                </h2>
                <p className="text-sm text-gray-500">{user.email}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {!editingName && (
                <button
                  type="button"
                  onClick={() => setEditingName(true)}
                  className="rounded-full border border-gray-300 bg-white px-5 py-2.5 text-xs font-medium text-gray-900 transition hover:border-black"
                >
                  Edit Name
                </button>
              )}

              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full bg-black px-5 py-2.5 text-xs font-medium text-white transition hover:bg-gray-800"
              >
                Logout
              </button>
            </div>
          </div>

          {/* Inline Name Edit Form */}
          {editingName && (
            <form
              onSubmit={handleSaveName}
              className="mt-6 flex flex-col gap-3 border-t border-gray-100 pt-6 sm:flex-row"
            >
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Enter your name"
                className="flex-1 rounded-2xl border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-black"
              />

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={savingName}
                  className="rounded-full bg-black px-5 py-2.5 text-xs font-medium text-white transition hover:bg-gray-800 disabled:bg-gray-400"
                >
                  {savingName ? "Saving..." : "Save"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEditingName(false);
                    setNameInput(user.name);
                  }}
                  className="rounded-full border border-gray-300 bg-white px-5 py-2.5 text-xs font-medium text-gray-700 transition hover:border-black"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {savedNotice && (
            <p className="mt-4 text-xs font-medium text-green-700">
              ✓ {savedNotice}
            </p>
          )}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
              ACTIVE RENTALS
            </p>
            <p className="mt-2 text-3xl font-semibold text-gray-900">
              {activeBookingsCount}
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
              TOTAL BOOKINGS
            </p>
            <p className="mt-2 text-3xl font-semibold text-gray-900">
              {totalBookingsCount}
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
              SAVED WISHLIST
            </p>
            <p className="mt-2 text-3xl font-semibold text-gray-900">
              {wishlistCount}
            </p>
          </div>
        </div>

        {/* Quick Navigation Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href="/bookings"
            className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:border-black"
          >
            <h3 className="text-lg font-semibold text-gray-900">
              My Bookings →
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              View upcoming rentals, booking IDs, or cancel reservations.
            </p>
          </Link>

          <Link
            href="/wishlist"
            className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:border-black"
          >
            <h3 className="text-lg font-semibold text-gray-900">
              Saved Wishlist →
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Revisit the outfits you saved for your upcoming occasions.
            </p>
          </Link>
        </div>

      </section>

    </main>
  );
}