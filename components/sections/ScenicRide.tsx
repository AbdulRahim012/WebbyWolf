"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const listItems = [
  "Lorem ipsum dolor sit amet",
  "Lorem ipsum dolor sit amet",
  "Lorem ipsum dolor sit amet",
  "Lorem ipsum dolor sit amet",
];

export default function ScenicRide() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-full h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1558980664-1db506751c6c?w=800&q=80"
                alt="Scenic Ride"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-[#1959AC] text-sm sm:text-base mb-2">Lorem ipsum</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#222222] mb-6" style={{ letterSpacing: "-0.02em" }}>
              LOREM IPSUM DOLOR SIT AMET CONSECTETUR. ENIM DONEC.
            </h2>
            <p className="text-gray-600 mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vel pellentesque odio nibh amet non.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {listItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <span className="text-[#1959AC]">•</span>
                  <span className="text-gray-700">{item}</span>
                </motion.div>
              ))}
            </div>

            <Button className="bg-[#1959AC] hover:bg-[#0546D2] text-white">
              Lorem ipsum <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            {/* Gradient Divider */}
            <div className="mt-8 h-1 bg-gradient-to-r from-green-500 to-purple-600 rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

