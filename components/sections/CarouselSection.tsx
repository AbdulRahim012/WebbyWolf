"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CarouselSection() {
  const [currentSlide, setCurrentSlide] = useState(1);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const slides = [1, 2, 3, 4, 5];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-center text-[#222222] mb-6" style={{ letterSpacing: "-0.02em" }}>
            LOREM IPSUM DOLOR SIT AMET
          </h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Aliquet sed nulla tincidunt pulvinar sed fames sit facilisis dictumst.
          </p>

          <div className="relative">
            <div className="relative w-full h-[400px] lg:h-[500px] rounded-lg overflow-hidden mb-8">
              <img
                src="https://images.unsplash.com/photo-1558980664-1db506751c6c?w=1200&q=80"
                alt="Carousel"
                className="w-full h-full object-cover"
              />

              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute bottom-4 right-4 bg-white p-6 rounded-lg shadow-xl max-w-sm"
              >
                <div className="absolute top-2 right-2 text-red-500">📌</div>
                <h3 className="text-xl font-bold text-[#222222] mb-3">Artist & Investor</h3>
                <p className="text-gray-600 mb-4">
                  Lorem ipsum dolor sit amet consectetur. Vulputate amet aliquet morbi suspendisse convallis.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center text-[#1959AC] hover:text-[#0546D2] font-semibold"
                >
                  Read Full Story <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </motion.div>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center gap-2">
              {slides.map((slide) => (
                <button
                  key={slide}
                  onClick={() => setCurrentSlide(slide)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentSlide === slide ? "bg-[#1959AC] w-8" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

