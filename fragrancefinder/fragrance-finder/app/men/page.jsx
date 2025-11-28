"use client";
import { useState } from "react";

export default function MenPage() {
  const [showBest, setShowBest] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900">Men's Fragrances</h1>
      <p className="text-gray-600 mt-3">
        Explore masculine scents ranging from fresh to woody.
      </p>

      <button
        onClick={() => setShowBest(!showBest)}
        className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow"
      >
        {showBest ? "Hide Best Sellers" : "View Best Sellers"}
      </button>

      {showBest && (
        <div className="mt-6 bg-gray-100 p-6 rounded-lg shadow">
          <h2 className="font-semibold text-xl text-gray-800">
            🔥 Best Sellers for Men
          </h2>
          <ul className="mt-3 list-disc ml-6 text-gray-700">
            <li>Dior Sauvage</li>
            <li>Bleu de Chanel</li>
            <li>Armani Acqua di Gio</li>
          </ul>
        </div>
      )}
    </div>
  );
}
