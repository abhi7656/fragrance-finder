"use client";

import { useState } from "react";

export default function FragranceCard({ item }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-[1.03] hover:shadow-2xl transition duration-300 cursor-pointer">

      <div className="w-full h-64 bg-gray-200">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover rounded-t-xl"
        />
      </div>

      <div className="p-5">
        <h2 className="text-xl font-bold">{item.name}</h2>
        <p className="text-gray-600">{item.brand}</p>
        <p className="font-bold text-blue-600 text-lg mt-2">${item.price}</p>

        <button
          onClick={() => setShowDetails(!showDetails)}
          className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
        >
          {showDetails ? "Hide Details" : "View Details"}
        </button>

        {showDetails && (
          <p className="mt-4 bg-gray-100 p-3 rounded-lg text-sm text-gray-700">
            A refreshing and modern fragrance loved worldwide.
          </p>
        )}
      </div>
    </div>
  );
}
