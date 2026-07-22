"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      className="min-h-[90vh] flex flex-col justify-center items-center text-center px-6 py-16"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <motion.p
        className="uppercase tracking-[4px] sm:tracking-[6px] md:tracking-[8px] text-gray-500 mb-6 text-sm sm:text-base"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        MILI MESHRAM
      </motion.p>

      <motion.h1
        className="text-5xl sm:text-6xl md:text-8xl font-bold mb-8 max-w-5xl leading-tight"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        LEKH.ART
      </motion.h1>

      <motion.p
        className="text-gray-600 text-lg md:text-xl max-w-2xl mb-10 px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        <span className="font-semibold">
          Minimal Strokes. Maximum Impact.
        </span>
        <br />
        <br />
        Discover unique artworks inspired by nature, emotion, and modern
        expression.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Link
          href="/gallery"
          className="inline-block bg-black text-white px-6 py-3 md:px-8 md:py-4 rounded-md hover:bg-gray-800 transition"
        >
          Explore Collection
        </Link>
      </motion.div>
    </motion.section>
  );
}