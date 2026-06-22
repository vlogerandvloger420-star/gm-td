"use client";

import React from "react";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#050505] border-t border-white/5 py-12 md:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Upper Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Brand Info */}
          <div className="md:col-span-2">
            <span className="font-space text-sm tracking-[0.4em] text-white uppercase font-bold mb-4 block">
              Elevate Horizon
            </span>
            <p className="font-inter text-xs text-white/40 leading-relaxed font-light max-w-sm">
              We engineer premium digital experiences, AI-driven growth models, and cinematic architectures for high-growth enterprises. Scale your brand beyond limits.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <span className="font-space text-[10px] tracking-[0.2em] text-[#6D28FF] uppercase font-bold mb-4 block">
              Navigation
            </span>
            <ul className="space-y-2 font-inter text-xs text-white/50 font-light">
              <li>
                <a href="#hero" className="hover:text-white transition-colors duration-300">Hero</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors duration-300">About</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors duration-300">Services</a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-white transition-colors duration-300">Portfolio</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Process & Social */}
          <div>
            <span className="font-space text-[10px] tracking-[0.2em] text-[#6D28FF] uppercase font-bold mb-4 block">
              Resources
            </span>
            <ul className="space-y-2 font-inter text-xs text-white/50 font-light">
              <li>
                <a href="#process" className="hover:text-white transition-colors duration-300">Our Process</a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors duration-300">Client Reviews</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors duration-300">Contact Us</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Lower Footer (Copyright and back to top) */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="font-space text-[9px] tracking-[0.2em] text-white/30 uppercase">
            © 2026 ELEVATE HORIZON. ALL RIGHTS RESERVED.
          </span>

          <div className="flex items-center gap-6 font-space text-[9px] tracking-[0.2em] text-white/30 uppercase">
            <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Terms of Service</a>
            
            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-[#A855F7] transition-all duration-300 cursor-pointer"
              data-magnetic
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
