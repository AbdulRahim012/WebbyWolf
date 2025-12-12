"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    icon: "☁️",
    text: "Lorem ipsum dolor sit amet consectetur. Vulputate amet aliquet morbi suspendisse convallis.",
    name: "Jane Cooper",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  {
    icon: "⭐",
    text: "Lorem ipsum dolor sit amet consectetur. Vulputate amet aliquet morbi suspendisse convallis.",
    name: "Ralph Edwards",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
  {
    icon: "🏰",
    text: "Lorem ipsum dolor sit amet consectetur. Vulputate amet aliquet morbi suspendisse convallis.",
    name: "Courtney Henry",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
  {
    icon: "⏰",
    text: "Lorem ipsum dolor sit amet consectetur. Vulputate amet aliquet morbi suspendisse convallis.",
    name: "Cameron",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
];

export default function FooterCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 lg:py-24 bg-[#1959AC] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <p className="text-blue-200 text-sm mb-2">Join other Sun harvesters</p>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="flex-1">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4" style={{ letterSpacing: "-0.02em" }}>
                LOREM IPSUM DOLOR SIT AMET
              </h2>
              <p className="text-blue-100 max-w-2xl">
                Dui euismod iaculis libero, aliquet vitae et elementum porttitor. Eleifend mi tristique condimentum congue fusce nunc, donec magnis commodo.
              </p>
            </div>
            <Button className="bg-white text-[#1959AC] hover:bg-gray-100">
              Lorem ipsum
            </Button>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl mb-4">{testimonial.icon}</div>
              <p className="text-blue-100 mb-6">{testimonial.text}</p>
              <div className="flex items-center justify-center gap-3">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="font-semibold">{testimonial.name}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-12">
          <div className="w-2 h-2 rounded-full bg-white/30" />
          <div className="w-2 h-2 rounded-full bg-white" />
        </div>
      </div>
    </section>
  );
}

