"use client";

import { useState } from "react";
import FragranceCard from "@/components/FragranceCard";
import sample from "@/assets/sample-data.json";

export default function Home() {
  const [query, setQuery] = useState("");

  const filtered = sample.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">

      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900">
          Discover Top Trending Fragrances
        </h1>
        <p className="text-gray-600 mt-3 text-lg">
          Browse the most loved perfumes of 2025.
        </p>

        <input
          type="text"
          placeholder="Search fragrances..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="mt-6 w-full sm:w-96 p-3 rounded-lg border shadow-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {filtered.map((item) => (
          <FragranceCard key={item.id} item={item} />
        ))}
      </div>

    </main>
  );
}
