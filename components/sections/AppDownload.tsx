"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function AppDownload() {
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
            <p className="text-[#1959AC] text-sm sm:text-base mb-2">Lorem ipsum</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#222222] mb-6" style={{ letterSpacing: "-0.02em" }}>
              Lorem Ipsum Dolor Sit Amet
            </h2>
            <p className="text-gray-600 mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vulputate amet aliquet morbi suspendisse convallis. Urna a urna lectus donec felis risus duis pellentesque.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#"
                className="inline-block"
              >
                <img
                  src="https://via.placeholder.com/180x60/000000/FFFFFF?text=Get+it+on+Google+Play"
                  alt="Get it on Google Play"
                  className="h-12 sm:h-14"
                />
              </a>
              <a
                href="#"
                className="inline-block"
              >
                <img
                  src="https://via.placeholder.com/180x60/000000/FFFFFF?text=Download+on+App+Store"
                  alt="Download on the App Store"
                  className="h-12 sm:h-14"
                />
              </a>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="relative w-64 h-[500px]">
              <img
                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80"
                alt="Mobile App"
                className="w-full h-full object-contain"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

