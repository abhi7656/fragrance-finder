"use client";
import { useState } from "react";

export default function Seasons() {
  const [season, setSeason] = useState("Summer");

  const fragrances = {
    Summer: ["Dior Homme Cologne", "Versace Eau Fraîche", "YSL Y EDT"],
    Winter: ["Tom Ford Tobacco Vanille", "Dior Homme Intense", "Spicebomb Extreme"],
    Spring: ["Chanel Chance Eau Tendre", "Dolce & Gabbana Light Blue", "Gucci Bloom"],
    Fall: ["Burberry Hero", "Bleu de Chanel Parfum", "Armani Code"],
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900">Seasonal Suggestions</h1>

      <p className="text-gray-600 mt-3">
        Choose a season to see curated fragrance options.
      </p>

      <div className="mt-6">
        <select
          value={season}
          onChange={(e) => setSeason(e.target.value)}
          className="p-3 border rounded-lg shadow-sm bg-white text-gray-800"
        >
          <option>Summer</option>
          <option>Winter</option>
          <option>Spring</option>
          <option>Fall</option>
        </select>
      </div>

      <p className="mt-6 text-lg text-blue-600 font-semibold">
        Showing perfumes for: {season}
      </p>

      <ul className="mt-4 space-y-2 text-gray-800 bg-gray-100 p-4 rounded-lg shadow">
        {fragrances[season].map((item) => (
          <li key={item} className="list-disc ml-5">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
