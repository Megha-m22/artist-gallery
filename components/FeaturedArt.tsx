"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function FeaturedArt() {
  const artworks = [
    {
      title: "Golden Horizon",
      category: "Abstract",
      image: "/artworks/art1.jpg",
      slug: "golden-horizon",
    },
    {
      title: "Silent Bloom",
      category: "Nature",
      image: "/artworks/art2.jpg",
      slug: "silent-bloom",
    },
    {
      title: "Whispers",
      category: "Contemporary",
      image: "/artworks/art3.jpg",
      slug: "whispers",
    },
  ];

  return (
    <section className="px-6 md:px-10 py-16 md:py-24">

      <motion.h2
        className="text-4xl sm:text-5xl font-bold mb-12 md:mb-16 text-center text-[#2B1B12]"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Featured Works
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {artworks.map((art, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ y: -10 }}
          >
            <Link
              href={`/artwork/${art.slug}`}
              className="group cursor-pointer block"
            >
              <div className="overflow-hidden rounded-lg shadow-md">
                <img
                  src={art.image}
                  alt={art.title}
                  className="w-full h-[350px] md:h-[450px] object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <h3 className="text-2xl mt-4 text-[#2B1B12]">
                {art.title}
              </h3>

              <p className="text-[#6B4F3A]">
                {art.category}
              </p>
            </Link>
          </motion.div>
        ))}

      </div>
    </section>
  );
}