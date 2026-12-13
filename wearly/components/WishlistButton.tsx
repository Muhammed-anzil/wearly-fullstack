"use client";

import { useEffect, useState } from "react";
import { API_BASE_URL, getAuthHeaders, getAuthToken } from "@/lib/api";

interface WishlistButtonProps {
  outfitId?: number;
  id?: number;
  outfit?: { id: number };
}

// Shared in-memory cache so multiple cards fetch /api/wishlist/ only once per page load
let cachedIds: Set<number> | null = null;
let fetchPromise: Promise<Set<number>> | null = null;

async function getSavedOutfitIds(): Promise<Set<number>> {
  if (cachedIds) return cachedIds;
  if (fetchPromise) return fetchPromise;

  fetchPromise = (async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/wishlist/`, {
        headers: getAuthHeaders(),
      });

      if (!res.ok) {
        cachedIds = new Set();
        return cachedIds;
      }

      const data: { id: number }[] = await res.json();
      cachedIds = new Set(Array.isArray(data) ? data.map((item) => item.id) : []);
      return cachedIds;
    } catch {
      cachedIds = new Set();
      return cachedIds;
    } finally {
      fetchPromise = null;
    }
  })();

  return fetchPromise;
}

export default function WishlistButton({
  outfitId,
  id,
  outfit,
}: WishlistButtonProps) {
  const targetId = outfitId ?? id ?? outfit?.id;

  const [saved, setSaved] = useState(false);
  const [toggling, setToggling] = useState(false);

  useEffect(() => {
    if (!targetId || !getAuthToken()) {
      setSaved(false);
      return;
    }

    let isMounted = true;

    getSavedOutfitIds().then((ids) => {
      if (isMounted) {
        setSaved(ids.has(targetId));
      }
    });

    const handleSync = () => {
      if (cachedIds && targetId) {
        setSaved(cachedIds.has(targetId));
      }
    };

    window.addEventListener("wearly-wishlist-sync", handleSync);
    return () => {
      isMounted = false;
      window.removeEventListener("wearly-wishlist-sync", handleSync);
    };
  }, [targetId]);

  const handleToggle = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (!targetId || toggling) return;

    if (!getAuthToken()) {
      window.location.href = "/login";
      return;
    }

    setToggling(true);

    try {
      const response = await fetch(`${API_BASE_URL}/wishlist/toggle/`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ outfit_id: targetId }),
      });

      if (response.status === 401) {
        localStorage.removeItem("wearly-token");
        localStorage.removeItem("wearly-user");
        window.location.href = "/login";
        return;
      }

      if (response.ok) {
        const data = await response.json();
        const isWishlisted = Boolean(data.wishlisted);

        if (!cachedIds) {
          cachedIds = new Set();
        }
        if (isWishlisted) {
          cachedIds.add(targetId);
        } else {
          cachedIds.delete(targetId);
        }

        setSaved(isWishlisted);
        window.dispatchEvent(new Event("wearly-wishlist-sync"));
      }
    } finally {
      setToggling(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={toggling}
      aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
      className={`flex h-10 w-10 items-center justify-center rounded-full border bg-white/95 text-base shadow-sm backdrop-blur transition ${
        saved
          ? "border-red-200 text-red-600 hover:border-red-400"
          : "border-gray-200 text-gray-700 hover:border-black hover:text-black"
      } disabled:opacity-60`}
    >
      {saved ? "♥" : "♡"}
    </button>
  );
}