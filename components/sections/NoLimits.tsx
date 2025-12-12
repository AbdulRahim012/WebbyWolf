"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const images = [
  "https://images.unsplash.com/photo-1558980664-1db506751c6c?w=300&q=80",
  "https://images.unsplash.com/photo-1558980664-1db506751c6c?w=300&q=80",
  "https://images.unsplash.com/photo-1558980664-1db506751c6c?w=300&q=80",
  "https://images.unsplash.com/photo-1558980664-1db506751c6c?w=300&q=80",
  "https://images.unsplash.com/photo-1558980664-1db506751c6c?w=300&q=80",
  "https://images.unsplash.com/photo-1558980664-1db506751c6c?w=300&q=80",
];

export default function NoLimits() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#1959AC] text-sm sm:text-base mb-2 uppercase">NO LIMITS</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#222222] mb-6" style={{ letterSpacing: "-0.02em" }}>
              LOREM IPSUM DOLOR SIT AMET
            </h2>
            <p className="text-gray-600 mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nisl faucibus vitae porttitor pharetra tempor quis arcu. Ipsum nullam.
            </p>
            <Button className="bg-[#1959AC] hover:bg-[#0546D2] text-white">
              Lorem ipsum <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>

          {/* Right Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="relative h-48 rounded-lg overflow-hidden group"
              >
                <img
                  src={image}
                  alt={`Feature ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

