"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-[#F4E3D3]/95 backdrop-blur border-b border-[#D6B89C]">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

        <Link href="/" className="leading-tight">
          <h1 className="text-2xl font-bold text-[#2B1B12]">
            LEKH.ART
          </h1>

          <p className="text-xs text-[#8B4513] tracking-[2px] uppercase">
            Mili Meshram
          </p>
        </Link>

        <div className="flex items-center gap-8 text-[#5C4033] font-medium">
          <Link href="/" className="hover:text-[#8B4513] transition">
            Home
          </Link>

          <Link href="/gallery" className="hover:text-[#8B4513] transition">
            Gallery
          </Link>

          <Link href="/admin" className="hover:text-[#8B4513] transition">
            Admin
          </Link>
        </div>

      </nav>
    </header>
  );
}