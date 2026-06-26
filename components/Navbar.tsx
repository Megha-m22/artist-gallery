"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="border-b border-[#C8A98B] bg-[#F4E3D3] sticky top-0 z-50">

      <div className="flex justify-between items-center px-6 md:px-12 py-6">

        <Link href="/">
          <h1 className="text-3xl font-bold tracking-wider text-[#2B1B12]">
            ArtistName
          </h1>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 text-lg text-[#2B1B12]">
          <li>
            <Link href="/" className="hover:text-[#8B4513]">
              Home
            </Link>
          </li>

          <li>
            <Link href="/gallery" className="hover:text-[#8B4513]">
              Gallery
            </Link>
          </li>

          <li>
            <a href="#about" className="hover:text-[#8B4513]">
              About
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-[#8B4513]">
              Contact
            </a>
          </li>
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>

      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden flex flex-col items-center gap-6 pb-6 text-lg text-[#2B1B12]">

          <li>
            <Link href="/">Home</Link>
          </li>

          <li>
            <Link href="/gallery">Gallery</Link>
          </li>

          <li>
            <a href="#about">About</a>
          </li>

          <li>
            <a href="#contact">Contact</a>
          </li>

        </ul>
      )}

    </nav>
  );
}