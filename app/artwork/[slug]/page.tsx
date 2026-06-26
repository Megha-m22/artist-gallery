"use client";

import { useState, use } from "react";
import { artworks } from "../../../data/artworks";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";

export default function ArtworkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const { slug } = use(params);

  const artwork = artworks.find(
    (art) => art.slug === slug
  );

  if (!artwork) {
    return (
      <>
        <Navbar />
        <section className="min-h-screen flex items-center justify-center">
          <h1 className="text-4xl font-bold">
            Artwork not found
          </h1>
        </section>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-20">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

          {/* Artwork Image */}
          <div>
            <img
              src={artwork.image}
              alt={artwork.title}
              onClick={() => setIsOpen(true)}
              className="w-full rounded-lg shadow-lg cursor-zoom-in hover:opacity-95 transition"
            />
          </div>

          {/* Artwork Details */}
          <div>

            <p className="uppercase tracking-[4px] md:tracking-[6px] text-[#8B4513] mb-4 text-sm">
              {artwork.category}
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              {artwork.title}
            </h1>

            <p className="text-2xl md:text-3xl font-bold text-[#8B4513] mb-8">
              {artwork.price}
            </p>

            <div className="space-y-3 mb-8 text-[#5C4033]">

              <p>
                <strong>Medium:</strong> {artwork.medium}
              </p>

              <p>
                <strong>Dimensions:</strong> {artwork.dimensions}
              </p>

              <p>
                <strong>Year:</strong> {artwork.year}
              </p>

              <p>
                <strong>Status:</strong> Available
              </p>

            </div>

            <p className="text-[#5C4033] leading-8 mb-10">
              {artwork.description}
            </p>

            <a
              href={`https://wa.me/919876543210?text=Hello, I'm interested in the artwork "${artwork.title}".`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#8B4513] text-white px-8 py-4 rounded-md hover:bg-[#6F3410] transition"
            >
              Enquire on WhatsApp
            </a>

            <p className="mt-4 text-[#5C4033]">
              WhatsApp: +91 98765 43210
            </p>

          </div>

        </div>

      </section>

      {/* Fullscreen Image Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={() => setIsOpen(false)}
        >
          <img
            src={artwork.image}
            alt={artwork.title}
            className="max-w-[90%] max-h-[90%] rounded-lg"
          />

          <button
            className="absolute top-6 right-8 text-white text-4xl"
            onClick={() => setIsOpen(false)}
          >
            ×
          </button>
        </div>
      )}

      <Footer />
    </>
  );
}