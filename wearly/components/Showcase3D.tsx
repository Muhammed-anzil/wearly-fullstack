"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export interface ShowcaseOutfit {
  id: number;
  name: string;
  category: string;
  occasion: string;
  price: number;
  rating: number;
  sizes: string[];
  image: string;
  description?: string;
}

interface Showcase3DProps {
  outfits: ShowcaseOutfit[];
}

export default function Showcase3D({ outfits }: Showcase3DProps) {
  const items = outfits.slice(0, 6);
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ rotateX: 4, rotateY: -8 });
  const [glare, setGlare] = useState({ x: 50, y: 35 });
  const [isHovered, setIsHovered] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  // Auto-rotate showcase when user is not interacting
  useEffect(() => {
    if (items.length <= 1 || isHovered) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 3800);

    return () => clearInterval(timer);
  }, [items.length, isHovered]);

  if (items.length === 0) {
    return (
      <div className="flex aspect-[4/5] w-full items-center justify-center rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm text-gray-500">
          Start the Django server on port 8000 to load the 3D outfit showcase.
        </p>
      </div>
    );
  }

  const activeOutfit = items[activeIndex] || items[0];
  const prevIndex = (activeIndex - 1 + items.length) % items.length;
  const nextIndex = (activeIndex + 1) % items.length;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rotateX: Number((-normY * 22).toFixed(2)),
      rotateY: Number((normX * 26).toFixed(2)),
    });

    setGlare({
      x: Math.round((normX + 0.5) * 100),
      y: Math.round((normY + 0.5) * 100),
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 4, rotateY: -8 });
    setGlare({ x: 50, y: 35 });
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <div className="relative mx-auto w-full max-w-lg select-none">
      {/* 3D Perspective Stage */}
      <div
        ref={stageRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: "1300px" }}
        className="relative flex h-[470px] w-full items-center justify-center sm:h-[520px]"
      >
        {/* Ambient 3D Pedestal Ring */}
        <div
          aria-hidden="true"
          style={{
            transform: `rotateX(72deg) rotateZ(${activeIndex * 45}deg)`,
          }}
          className="pointer-events-none absolute bottom-4 h-64 w-64 rounded-full border border-dashed border-gray-300/90 transition-transform duration-700 sm:h-72 sm:w-72"
        />

        {/* Left Background 3D Card */}
        {items.length > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`View ${items[prevIndex].name}`}
            style={{
              transform:
                "translateX(-115px) translateZ(-120px) rotateY(28deg) scale(0.82)",
            }}
            className="absolute hidden overflow-hidden rounded-3xl border border-gray-200 bg-white opacity-60 shadow-md transition-all duration-500 hover:opacity-90 sm:block"
          >
            <img
              src={items[prevIndex].image}
              alt={items[prevIndex].name}
              className="h-72 w-52 object-cover"
            />
          </button>
        )}

        {/* Right Background 3D Card */}
        {items.length > 2 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label={`View ${items[nextIndex].name}`}
            style={{
              transform:
                "translateX(115px) translateZ(-120px) rotateY(-28deg) scale(0.82)",
            }}
            className="absolute hidden overflow-hidden rounded-3xl border border-gray-200 bg-white opacity-60 shadow-md transition-all duration-500 hover:opacity-90 sm:block"
          >
            <img
              src={items[nextIndex].image}
              alt={items[nextIndex].name}
              className="h-72 w-52 object-cover"
            />
          </button>
        )}

        {/* Center Interactive 3D Hero Model Card */}
        <div
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
            transition: isHovered
              ? "transform 120ms ease-out"
              : "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="relative z-10 w-[280px] sm:w-[320px]"
        >
          {/* Floating Top Badge (Pops forward in Z-space) */}
          <div
            style={{ transform: "translateZ(52px)" }}
            className="absolute -left-4 -top-4 z-20 flex items-center gap-2 rounded-full border border-gray-200 bg-white/95 px-4 py-2 shadow-lg backdrop-blur"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-800">
              {activeOutfit.occasion} · ★ {activeOutfit.rating}
            </span>
          </div>

          {/* Main 3D Card Body */}
          <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl">
            <Link href={`/outfit/${activeOutfit.id}`} className="block">
              <img
                src={activeOutfit.image}
                alt={activeOutfit.name}
                className="aspect-[4/5] w-full object-cover transition-all duration-500"
              />
            </Link>

            {/* Dynamic Specular Light Sheen */}
            <div
              aria-hidden="true"
              style={{
                background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.34), transparent 60%)`,
              }}
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            />
          </div>

          {/* Floating Bottom Info & Price Card (Pops forward in Z-space) */}
          <div
            style={{ transform: "translateZ(64px)" }}
            className="relative -mt-12 mx-3 rounded-2xl border border-gray-200 bg-white/95 p-4 shadow-xl backdrop-blur"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400">
                  {activeOutfit.category}
                </p>
                <Link
                  href={`/outfit/${activeOutfit.id}`}
                  className="mt-0.5 block truncate text-base font-semibold text-gray-900 hover:underline"
                >
                  {activeOutfit.name}
                </Link>
              </div>

              <div className="shrink-0 text-right">
                <p className="text-base font-bold text-gray-900">
                  ₹{activeOutfit.price}
                </p>
                <p className="text-[11px] text-gray-500">/ day</p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-2.5">
              <span className="text-[11px] text-gray-500">
                Move cursor to rotate 3D
              </span>

              <Link
                href={`/outfit/${activeOutfit.id}`}
                className="rounded-full bg-black px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-gray-800"
              >
                Rent Now →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 3D Carousel Controls & Dots */}
      {items.length > 1 && (
        <div className="mt-3 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous 3D outfit"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white text-sm text-gray-800 transition hover:border-black"
          >
            ←
          </button>

          <div className="flex items-center gap-1.5">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show ${item.name} in 3D`}
                className={`h-2 rounded-full transition-all ${
                  idx === activeIndex
                    ? "w-7 bg-black"
                    : "w-2 bg-gray-300 hover:bg-gray-500"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next 3D outfit"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white text-sm text-gray-800 transition hover:border-black"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}