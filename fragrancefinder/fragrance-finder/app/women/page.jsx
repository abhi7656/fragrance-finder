"use client";
import { useState } from "react";

export default function WomenPage() {
  const [showTopPicks, setShowTopPicks] = useState(false);

  const topPicks = [
    "Carolina Herrera Good Girl",
    "Chanel Coco Mademoiselle",
    "YSL Black Opium",
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900">Women's Fragrances</h1>

      <p className="text-gray-600 mt-3">
        Floral, elegant, sensual — explore iconic women's perfumes.
      </p>

      <button
        onClick={() => setShowTopPicks(!showTopPicks)}
        className="mt-6 bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-lg shadow"
      >
        {showTopPicks ? "Hide Top Picks" : "View Top Picks"}
      </button>

      {showTopPicks && (
        <div className="mt-6 bg-pink-50 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-pink-700">💖 Top Picks</h2>
          <ul className="mt-3 list-disc ml-6 text-gray-800">
            {topPicks.map((perfume) => (
              <li key={perfume}>{perfume}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
