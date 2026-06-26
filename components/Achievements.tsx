"use client";

import { motion } from "framer-motion";

export default function Achievements() {
  const achievements = [
    {
      year: "2025",
      title: "Solo Exhibition",
      description: "Presented a solo exhibition at Raipur Art Gallery.",
    },
    {
      year: "2024",
      title: "Featured Artist",
      description: "Featured in the Chhattisgarh Contemporary Art Festival.",
    },
    {
      year: "2023",
      title: "100+ Artworks Sold",
      description: "Reached a milestone of selling over 100 original artworks.",
    },
  ];

  return (
    <section className="py-16 md:py-24 px-6 md:px-10">
      <motion.h2
        className="text-4xl sm:text-5xl font-bold text-center mb-16 text-[#2B1B12]"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Journey & Achievements
      </motion.h2>

      <div className="max-w-4xl mx-auto space-y-8">
        {achievements.map((item, index) => (
          <motion.div
            key={index}
            className="border-l-4 border-[#8B4513] pl-8 py-2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
          >
            <p className="text-[#8B4513] font-bold text-lg">
              {item.year}
            </p>

            <h3 className="text-2xl font-semibold mt-1">
              {item.title}
            </h3>

            <p className="text-[#5C4033] mt-2 leading-7">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}