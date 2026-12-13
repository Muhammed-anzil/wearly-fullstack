"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface WearlyUser {
  name: string;
  email: string;
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<WearlyUser | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const syncUser = () => {
      const savedUser = localStorage.getItem("wearly-user");

      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    syncUser();
    window.addEventListener("storage", syncUser);

    return () => {
      window.removeEventListener("storage", syncUser);
    };
  }, [pathname]);

  const handleLogout = () => {
      localStorage.removeItem("wearly-user");
      localStorage.removeItem("wearly-token");
      setUser(null);
      setMenuOpen(false);
      window.location.href = "/login";
    };

  return (
    <nav className="border-b border-gray-200 bg-[#faf9f7]">
      <div className="mx-auto max-w-7xl px-6">

        {/* Main Navbar */}
        <div className="flex items-center justify-between py-5">

          {/* Logo */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="text-2xl font-bold tracking-tight text-gray-900"
          >
            WEARLY
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">

            <Link
              href="/browse"
              className="text-sm text-gray-600 transition hover:text-black"
            >
              Browse
            </Link>

            <Link
              href="/browse"
              className="text-sm text-gray-600 transition hover:text-black"
            >
              Categories
            </Link>

            <Link
              href="/#how-it-works"
              className="text-sm text-gray-600 transition hover:text-black"
            >
              How It Works
            </Link>

            <Link
              href="/wishlist"
              className="text-sm text-gray-600 transition hover:text-black"
            >
              ♡ Wishlist
            </Link>

            <Link
              href="/bookings"
              className="text-sm text-gray-600 transition hover:text-black"
            >
              My Bookings
            </Link>

          </div>

          {/* Desktop Auth / Action Buttons */}
          <div className="hidden items-center gap-4 md:flex">
            {user ? (
              <>
                <Link
                  href="/profile"
                  className="text-sm font-medium text-gray-900 underline-offset-4 transition hover:underline"
                >
                  Hi, {user.name}
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-full border border-gray-300 bg-white px-5 py-2 text-sm font-medium text-gray-900 transition hover:border-black"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium text-gray-700 transition hover:text-black"
                >
                  Log In
                </Link>

                <Link
                  href="/signup"
                  className="rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-xl text-gray-900 md:hidden"
          >
            {menuOpen ? "×" : "☰"}
          </button>

        </div>


        {/* Mobile Menu */}
        {menuOpen && (
          <div className="border-t border-gray-200 py-5 md:hidden">

            <div className="flex flex-col gap-2">

              <Link
                href="/browse"
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm text-gray-700 transition hover:bg-gray-100"
              >
                Browse
              </Link>

              <Link
                href="/browse"
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm text-gray-700 transition hover:bg-gray-100"
              >
                Categories
              </Link>

              <Link
                href="/#how-it-works"
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm text-gray-700 transition hover:bg-gray-100"
              >
                How It Works
              </Link>

              <Link
                href="/wishlist"
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm text-gray-700 transition hover:bg-gray-100"
              >
                ♡ Wishlist
              </Link>

              <Link
                href="/bookings"
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm text-gray-700 transition hover:bg-gray-100"
              >
                My Bookings
              </Link>

              {/* Mobile Auth Section */}
              <div className="mt-3 border-t border-gray-200 pt-4">
                {user ? (
                  <div className="flex flex-col gap-3">
                    <Link
                      href="/profile"
                      onClick={() => setMenuOpen(false)}
                      className="rounded-xl px-4 py-2 text-sm font-medium text-gray-900 transition hover:bg-gray-100"
                    >
                      My Account ({user.name})
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="rounded-full border border-gray-300 bg-white px-5 py-3 text-center text-sm font-medium text-gray-900 transition hover:border-black"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Link
                      href="/login"
                      onClick={() => setMenuOpen(false)}
                      className="rounded-full border border-gray-300 bg-white px-5 py-3 text-center text-sm font-medium text-gray-900 transition hover:border-black"
                    >
                      Log In
                    </Link>

                    <Link
                      href="/signup"
                      onClick={() => setMenuOpen(false)}
                      className="rounded-full bg-black px-5 py-3 text-center text-sm font-medium text-white transition hover:bg-gray-800"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

      </div>
    </nav>
  );
}