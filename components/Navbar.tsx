"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const menuItems = ["Lorem Ipsum", "Lorem Ipsum", "Lorem Ipsum"];

  return (
    <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-gray-800 text-white px-4 py-2 text-sm font-semibold"
          >
            LOGO
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item, index) => (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => setHoveredItem(item)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <button className="text-[#222222] hover:text-[#1959AC] transition-colors duration-200">
                  {item}
                </button>
                <AnimatePresence>
                  {hoveredItem === item && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 p-2"
                    >
                      <a href="#" className="block px-4 py-2 text-sm text-[#222222] hover:bg-gray-100 rounded">
                        Submenu Item 1
                      </a>
                      <a href="#" className="block px-4 py-2 text-sm text-[#222222] hover:bg-gray-100 rounded">
                        Submenu Item 2
                      </a>
                      <a href="#" className="block px-4 py-2 text-sm text-[#222222] hover:bg-gray-100 rounded">
                        Submenu Item 3
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            <Button variant="outline" className="bg-gray-800 text-white border-gray-800 hover:bg-gray-700">
              Sign In
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#222222]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-gray-200"
          >
            <div className="px-4 py-4 space-y-4">
              {menuItems.map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="block text-[#222222] hover:text-[#1959AC] transition-colors"
                >
                  {item}
                </a>
              ))}
              <Button variant="outline" className="w-full bg-gray-800 text-white border-gray-800">
                Sign In
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

