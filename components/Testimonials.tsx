"use client";

import { motion } from "framer-motion";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Priya Sharma",
      feedback:
        "The artwork brought warmth and personality to my home. Absolutely stunning!",
    },
    {
      name: "Rahul Verma",
      feedback:
        "Every brushstroke tells a story. The artist's work is truly captivating.",
    },
    {
      name: "Ananya Singh",
      feedback:
        "Beautiful artwork and wonderful communication throughout the purchase process.",
    },
  ];

  return (
    <section className="py-16 md:py-24 px-6 md:px-10 bg-[#EED7C5]">

      <motion.h2
        className="text-4xl sm:text-5xl font-bold text-center mb-14 text-[#2B1B12]"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        What Collectors Say
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            className="bg-[#F4E3D3] p-8 rounded-xl shadow-md"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
          >
            <p className="text-[#5C4033] italic mb-6 leading-8">
              "{testimonial.feedback}"
            </p>

            <h3 className="font-bold text-xl text-[#8B4513]">
              — {testimonial.name}
            </h3>
          </motion.div>
        ))}

      </div>
    </section>
  );
}