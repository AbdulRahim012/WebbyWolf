"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const cards = [
  {
    image: "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=600&q=80",
    title: "Lorem ipsum dolor sit amet consectetur.",
    description: "Lorem ipsum dolor sit amet consectetur. Nunc gravida consequat faucibus cursus nisi.",
  },
  {
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    title: "Lorem ipsum dolor sit amet consectetur.",
    description: "Lorem ipsum dolor sit amet consectetur. Nunc gravida consequat faucibus cursus nisi.",
  },
  {
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80",
    title: "Lorem ipsum dolor sit amet consectetur.",
    description: "Lorem ipsum dolor sit amet consectetur. Nunc gravida consequat faucibus cursus nisi.",
  },
  {
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80",
    title: "Lorem ipsum dolor sit amet consectetur.",
    description: "Lorem ipsum dolor sit amet consectetur. Nunc gravida consequat faucibus cursus nisi.",
  },
];

export default function ImageTextCards() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-[#1959AC] text-sm sm:text-base mb-2">Lorem ipsum dolor sit amet</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#222222] mb-4" style={{ letterSpacing: "-0.02em" }}>
            LOREM IPSUM DOLOR SIT
          </h2>
          <p className="text-gray-600 max-w-2xl">
            Lorem ipsum dolor sit amet consectetur. Amet sodales sociis facilisis donec dui.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-8 lg:gap-12">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative h-64 mb-4 overflow-hidden rounded-lg">
                <motion.img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <h3 className="text-xl font-semibold text-[#222222] mb-2">{card.title}</h3>
              <p className="text-gray-600 mb-4">{card.description}</p>
              <a
                href="#"
                className="inline-flex items-center text-[#1959AC] hover:text-[#0546D2] font-semibold group-hover:translate-x-2 transition-transform duration-300"
              >
                Learn More <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

