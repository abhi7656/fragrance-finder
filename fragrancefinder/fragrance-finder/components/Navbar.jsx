"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full shadow bg-white sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/">
          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900">
            Signature<span className="text-blue-600">Scents</span>
          </h1>
        </Link>

        <div className="hidden md:flex gap-8 text-gray-700 font-medium">
          <Link href="/">Home</Link>
          <Link href="/men">Men</Link>
          <Link href="/women">Women</Link>
          <Link href="/seasons">Seasons</Link>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-gray-50 px-6 py-4 space-y-4">
          <Link href="/">Home</Link>
          <Link href="/men">Men</Link>
          <Link href="/women">Women</Link>
          <Link href="/seasons">Seasons</Link>
        </div>
      )}
    </nav>
  );
}
