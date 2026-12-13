import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-14">

        {/* Top Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">

          {/* Brand Column */}
          <div className="md:col-span-2">
            <Link
              href="/"
              className="text-2xl font-bold tracking-tight text-gray-900"
            >
              WEARLY
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-gray-500">
              Curated occasion-wear rentals for weddings, receptions, and special
              celebrations. Wear luxury without owning it.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-900">
              Explore
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              <li>
                <Link href="/browse" className="transition hover:text-black">
                  Browse Outfits
                </Link>
              </li>
              <li>
                <Link
                  href="/#how-it-works"
                  className="transition hover:text-black"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="transition hover:text-black">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link href="/bookings" className="transition hover:text-black">
                  My Bookings
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Support */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-900">
              Company
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              <li>
                <Link href="/about" className="transition hover:text-black">
                  About WEARLY
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-black">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link href="/browse" className="transition hover:text-black">
                  Rental Guidelines
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-100 pt-8 text-xs text-gray-500 sm:flex-row">
          <p>© {new Date().getFullYear()} WEARLY. All rights reserved.</p>
          <p>Designed for effortless occasion styling.</p>
        </div>

      </div>
    </footer>
  );
}