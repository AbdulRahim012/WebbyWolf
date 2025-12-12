"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const testimonials = [
  {
    icon: "🔥",
    title: "Lorem ipsum dolor sit amet consectetur. Volutpat hac morbi egestas.",
    description: "Lorem ipsum dolor sit amet consectetur. Nunc gravida consequat faucibus cursus nisi.",
  },
  {
    icon: "🔥",
    title: "Lorem ipsum dolor sit amet consectetur. Volutpat hac morbi egestas.",
    description: "Lorem ipsum dolor sit amet consectetur. Nunc gravida consequat faucibus cursus nisi.",
  },
  {
    icon: "🔥",
    title: "Lorem ipsum dolor sit amet consectetur. Volutpat hac morbi egestas.",
    description: "Lorem ipsum dolor sit amet consectetur. Nunc gravida consequat faucibus cursus nisi.",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#1959AC] text-sm sm:text-base mb-2">Lorem ipsum dolor sit amet</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#222222] mb-4" style={{ letterSpacing: "-0.02em" }}>
              LOREM IPSUM DOLOR SIT AMET CONSECTETUR. EU ELIT.
            </h2>
            <p className="text-gray-600 mb-8">
              Lorem ipsum dolor sit amet consectetur. Amet sodales sociis facilisis donec dui.
            </p>

            <div className="space-y-6">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center text-2xl">
                    {testimonial.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#222222] mb-2">{testimonial.title}</h3>
                    <p className="text-gray-600">{testimonial.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full h-[500px] lg:h-[600px] rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80"
                alt="Testimonials"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Gradient Divider */}
        <div className="mt-16 h-1 bg-gradient-to-r from-green-500 to-purple-600 rounded-full" />
      </div>
    </section>
  );
}

