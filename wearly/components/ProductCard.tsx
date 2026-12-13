"use client";

import Link from "next/link";
import WishlistButton from "@/components/WishlistButton";

interface ProductCardProps {
  id: number;
  name: string;
  category: string;
  occasion: string;
  price: number;
  rating?: number;
  sizes?: string[];
  image: string;
}

export default function ProductCard({
  id,
  name,
  category,
  occasion,
  price,
  rating = 4.8,
  image,
}: ProductCardProps) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md">
      {/* Image + Wishlist Heart */}
      <div className="relative overflow-hidden bg-gray-100">
        <Link href={`/outfit/${id}`} className="block">
          <img
            src={image}
            alt={name}
            className="aspect-[4/5] w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </Link>

        <div className="absolute right-4 top-4 z-10">
          <WishlistButton id={id} />
        </div>
      </div>

      {/* Outfit Details */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-gray-400">
              {occasion} · {category}
            </p>

            <Link
              href={`/outfit/${id}`}
              className="mt-2 block text-xl font-semibold text-gray-900 hover:underline"
            >
              {name}
            </Link>
          </div>

          <span className="text-sm text-gray-600">★ {rating}</span>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
          <div>
            <span className="text-xl font-semibold text-gray-900">
              ₹{price}
            </span>
            <span className="ml-1 text-sm text-gray-500">/ day</span>
          </div>

          <Link
            href={`/outfit/${id}`}
            className="rounded-full bg-black px-5 py-2.5 text-xs font-medium text-white transition hover:bg-gray-800"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}