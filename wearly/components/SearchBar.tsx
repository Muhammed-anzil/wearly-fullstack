"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [query, setQuery] = useState("");

  const router = useRouter();

  function handleSearch() {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      return;
    }

    router.push(`/search?q=${encodeURIComponent(trimmedQuery)}`);
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (event.key === "Enter") {
      handleSearch();
    }
  }

  return (
    <div className="flex w-full items-center rounded-2xl border border-gray-200 bg-white p-2 shadow-sm">

      {/* Search Icon */}
      <div className="px-3 text-xl">
        🔍
      </div>

      {/* Input */}
      <input
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Search for sherwani, saree, tuxedo..."
        className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400"
      />

      {/* Search Button */}
      <button
        type="button"
        onClick={handleSearch}
        className="rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
      >
        Search
      </button>

    </div>
  );
}