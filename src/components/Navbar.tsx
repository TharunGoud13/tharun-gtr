"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-[#050505]/70 backdrop-blur-md border-b border-white/10 py-4 shadow-2xl"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Left Logo */}
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="cursor-pointer flex items-center gap-1 group"
        >
          <span className="text-2xl font-black tracking-tighter text-white group-hover:text-white/90 transition-colors">
            GT<span className="text-[#D40000] group-hover:translate-x-0.5 inline-block transition-transform">-</span>R
          </span>
        </div>

        {/* Center Links */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide text-white/70">
          {[
            { name: "Overview", id: "hero" },
            { name: "Performance", id: "performance" },
            { name: "Engineering", id: "engineering" },
            { name: "Heritage", id: "heritage" },
            { name: "Gallery", id: "final-reveal" },
          ].map((item) => (
            <button
              key={item.name}
              onClick={() => scrollToSection(item.id)}
              className="hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#D40000] hover:after:w-full after:transition-all after:duration-300"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Right CTA */}
        <div>
          <button
            onClick={() => scrollToSection("final-reveal")}
            className="relative group px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-widest text-white overflow-hidden border border-white/20 hover:border-[#D40000]/60 transition-all duration-300 shadow-lg hover:shadow-[#D40000]/20"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-[#D40000] to-[#FF3B30] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10">Explore GT-R</span>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
