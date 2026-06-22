"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  link: string;
  size: "large" | "medium";
}

export default function Portfolio() {
  const projects: Project[] = [
    {
      title: "Aether Dynamics",
      category: "AI Cloud Platform",
      description: "Aesthetic branding, custom design systems, and frontend architecture for a luxury high-performance AI compute infrastructure.",
      image: "/portfolio/aether.png",
      link: "#",
      size: "large",
    },
    {
      title: "Vesper Capital",
      category: "Venture Equity",
      description: "Luxury digital platform and brand refresh for a metropolitan private venture firm investing in emergent physical-intelligence technologies.",
      image: "/portfolio/vesper.png",
      link: "#",
      size: "medium",
    },
    {
      title: "Komorebi",
      category: "Luxury Fragrance",
      description: "E-commerce architecture and minimalist branding for an artisanal wellness brand blending traditional Japanese aromatics.",
      image: "/portfolio/komorebi.png",
      link: "#",
      size: "medium",
    },
    {
      title: "Titan Auto",
      category: "Electric Vehicles",
      description: "Interactive configurator, campaign creatives, and digital design for a next-generation luxury electric hypercar manufacturer.",
      image: "/portfolio/titan.png",
      link: "#",
      size: "large",
    },
  ];

  return (
    <section id="portfolio" className="relative py-24 md:py-32 bg-[#050505] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-0 w-[45vw] h-[45vw] ambient-glow-purple opacity-10 pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-[40vw] h-[40vw] ambient-glow-violet opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Grid */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="font-space text-xs md:text-sm tracking-[0.6em] text-[#6D28FF] uppercase font-bold mb-4 block">
              Case Studies
            </span>
            <h2 className="font-sora text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase leading-tight">
              Selected Digital <br />
              Artifacts
            </h2>
          </div>
          <p className="font-inter text-sm md:text-base text-white/45 max-w-sm leading-relaxed font-light">
            Explore our curated work. We execute visual excellence and core technological development for companies defining their industry horizons.
          </p>
        </div>

        {/* Portfolio Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {projects.map((project, index) => {
            const isLarge = project.size === "large";
            const colSpan = isLarge ? "lg:col-span-7" : "lg:col-span-5";
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 55 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.9, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`${colSpan} group relative flex flex-col cursor-pointer`}
                data-cursor="VIEW"
              >
                {/* Project Image Container */}
                <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden bg-[#0B0B0B] border border-white/5 shadow-2xl">
                  {/* Subtle hover overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-[#050505]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
                  
                  {/* Dynamic Inner Glow Border */}
                  <div className="absolute inset-0 border border-white/10 group-hover:border-[#A855F7]/30 transition-colors duration-500 rounded-3xl z-20 pointer-events-none" />

                  {/* Image itself */}
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority={index < 2}
                    className="object-cover transform scale-[1.01] group-hover:scale-105 transition-transform duration-700 ease-[0.16, 1, 0.3, 1]"
                  />
                </div>

                {/* Project Details */}
                <div className="mt-6 flex justify-between items-start px-2">
                  <div>
                    <span className="font-space text-[10px] tracking-[0.2em] text-[#A855F7] uppercase font-bold block mb-1">
                      {project.category}
                    </span>
                    <h3 className="font-sora text-xl font-bold tracking-tight text-white group-hover:text-white/80 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="font-inter text-xs text-white/45 leading-relaxed font-light mt-2 max-w-md">
                      {project.description}
                    </p>
                  </div>

                  {/* Upper Right Arrow Indicator */}
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 group-hover:text-white group-hover:border-[#A855F7] group-hover:bg-[#A855F7]/10 transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
