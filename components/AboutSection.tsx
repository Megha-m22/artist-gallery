"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <motion.section
      id="about"
      className="px-6 md:px-10 py-16 md:py-24 max-w-6xl mx-auto"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

        {/* Left Side - Artist Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="/artworks/artist.jpg"
            alt="Artist"
            className="w-full h-[350px] sm:h-[450px] md:h-[500px] object-cover rounded-lg shadow-lg"
          />
        </motion.div>

        {/* Right Side - Text */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="uppercase tracking-[4px] sm:tracking-[6px] text-[#8B4513] mb-4 text-sm sm:text-base">
            About The Artist
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold mb-6 md:mb-8 leading-tight">
            Creating stories through colors and emotions.
          </h2>

          <p className="text-[#5C4033] text-base md:text-lg leading-8 mb-6">
            Every artwork is a reflection of emotions, memories,
            and imagination. Inspired by nature, people, and
            everyday life, the artist transforms feelings into
            timeless visual experiences.
          </p>

          <p className="text-[#5C4033] text-base md:text-lg leading-8">
            Through acrylics, watercolors, and contemporary
            techniques, each piece aims to connect deeply with
            viewers and evoke meaningful conversations.
          </p>
        </motion.div>

      </div>
    </motion.section>
  );
}