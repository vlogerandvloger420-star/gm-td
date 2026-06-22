"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Fingerprint,
  Compass,
  Activity,
  Search,
  Share2,
  Cpu,
  Layers,
  Film,
  ArrowRight,
} from "lucide-react";

interface ServiceItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  tag: string;
}

export default function Services() {
  const services: ServiceItem[] = [
    {
      icon: <Fingerprint className="w-6 h-6" />,
      title: "Brand Identity",
      description: "Visual identity systems, luxury logo marks, premium typography packages, and comprehensive design systems built to establish aesthetic authority.",
      tag: "Identity",
    },
    {
      icon: <Compass className="w-6 h-6" />,
      title: "Web Design & Development",
      description: "Cinematic, responsive interfaces crafted with React, Next.js, and high-fidelity animations. Immersive web architecture that feels modern and premium.",
      tag: "Development",
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: "Performance Marketing",
      description: "Data-backed paid campaigns across Search, Social, and DSPs. Continuous creative testing and algorithmic bids designed to maximize ROAS.",
      tag: "Acquisition",
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: "Search Engine Optimization",
      description: "Deep semantic content architectures, technical crawls, and programmatic strategies engineered to capture high-intent organic search volume.",
      tag: "Growth",
    },
    {
      icon: <Share2 className="w-6 h-6" />,
      title: "Social Media Engineering",
      description: "Curated content creation, community architectures, and viral-growth frameworks that transform passive audiences into brand advocates.",
      tag: "Engagement",
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: "AI Automation Systems",
      description: "Deployment of custom agents, LLMs, and neural automation layers to optimize business workflows, lead triage, and customer response latency.",
      tag: "Technology",
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: "Creative Strategy",
      description: "High-tempo positioning models, competitor vulnerability audits, and mathematical creative playbooks tailored for aggressive market share growth.",
      tag: "Strategy",
    },
    {
      icon: <Film className="w-6 h-6" />,
      title: "Cinematic Video Production",
      description: "Luxury commercial video editing, 3D motion design, logo animations, and high-impact social-first short videos crafted to capture raw focus.",
      tag: "Media",
    },
  ];

  return (
    <section id="services" className="relative py-24 md:py-32 bg-[#0B0B0B] border-y border-white/5 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute bottom-0 right-0 w-[40vw] h-[40vw] ambient-glow-purple opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[30vw] h-[30vw] ambient-glow-violet opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-20">
          <span className="font-space text-xs md:text-sm tracking-[0.6em] text-[#A855F7] uppercase font-bold mb-4 block glow-text-purple">
            Our Capabilities
          </span>
          <h2 className="font-sora text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase mb-6 leading-tight">
            High-Performance <br />
            Services for Scale
          </h2>
          <p className="font-inter text-base text-white/50 leading-relaxed font-light">
            We operate at the convergence of technology and aesthetics. Our services are not standard marketing workflows—they are modular, highly optimized growth pipelines engineered to deliver extreme clarity and performance.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-card-glow p-8 rounded-3xl flex flex-col justify-between h-[340px] group cursor-pointer relative"
              data-cursor="LEARN"
            >
              <div>
                {/* Header info */}
                <div className="flex justify-between items-center mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/70 group-hover:text-[#A855F7] group-hover:bg-[#A855F7]/10 group-hover:border-[#A855F7]/20 transition-all duration-300">
                    {service.icon}
                  </div>
                  <span className="font-space text-[9px] tracking-widest text-white/30 uppercase font-semibold">
                    {service.tag}
                  </span>
                </div>

                <h3 className="font-sora text-lg font-bold tracking-tight text-white mb-3 group-hover:text-white transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="font-inter text-xs text-white/45 leading-relaxed font-light">
                  {service.description}
                </p>
              </div>

              {/* Stretched Link Icon */}
              <div className="flex items-center text-[10px] tracking-[0.2em] font-space text-white/30 group-hover:text-[#A855F7] font-semibold uppercase transition-colors duration-300 mt-6">
                <span>View Details</span>
                <ArrowRight className="w-3 h-3 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
