"use client";

import { motion } from "framer-motion";

export default function Collections() {
  const categories = [
    "Abstract",
    "Nature",
    "Portraits",
    "Contemporary",
  ];

  return (
    <section className="py-16 md:py-24 px-6 md:px-10">

      <motion.h2
        className="text-4xl sm:text-5xl font-bold text-center mb-12 md:mb-16 text-[#2B1B12]"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Explore Collections
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">

        {categories.map((category, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ y: -8 }}
            className="border border-[#C8A98B]
            py-12 md:py-16
            px-6
            text-center
            text-xl md:text-2xl
            rounded-lg
            hover:bg-[#8B4513]
            hover:text-white
            transition-all duration-300
            cursor-pointer
            flex items-center justify-center
            min-h-[200px]"
          >
            {category}
          </motion.div>
        ))}

      </div>
    </section>
  );
}