import Link from "next/link";

import Button from "@/components/Button";
import SearchBar from "@/components/SearchBar";

export default function Hero() {
  return (
    <section className="border-b border-gray-200 bg-[#faf9f7]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">

        {/* Left Content */}
        <div className="text-center lg:text-left">

          <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-gray-500 sm:text-sm">
            Occasion Wear Rental
          </p>

          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Rent the look.
            <br />
            Own the moment.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-gray-600 sm:text-lg lg:mx-0">
            Discover stylish outfits for weddings, parties,
            photoshoots and every special occasion.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">

            {/* Find Your Outfit */}
            <Link href="/browse">
              <Button>
                Find Your Outfit
              </Button>
            </Link>

            {/* Browse Collection */}
            <Link href="/browse">
              <Button className="!border-gray-300 !bg-white !text-gray-900 hover:!bg-gray-100">
                Browse Collection
              </Button>
            </Link>

          </div>

          {/* Search */}
          <div className="mt-8">
            <SearchBar />
          </div>

        </div>

        {/* Right Image */}
        <div className="relative">

          <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-gray-200">

            <img
              src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85"
              alt="Stylish occasion wear"
              className="h-full w-full object-cover"
            />

          </div>

        </div>

      </div>
    </section>
  );
}