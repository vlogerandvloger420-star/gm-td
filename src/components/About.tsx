"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Brain, Zap, Target, TrendingUp } from "lucide-react";

interface AboutCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

function AboutCard({ icon, title, description, index }: AboutCardProps) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative flex flex-col justify-between p-8 rounded-3xl bg-[#0B0B0B] border border-white/5 overflow-hidden h-[320px] transition-colors duration-500 hover:border-white/10"
    >
      {/* Dynamic Hover Glow Radial Gradient */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          background: `radial-gradient(300px circle at ${coords.x}px ${coords.y}px, rgba(109, 40, 255, 0.12), transparent 80%)`,
          opacity: isHovered ? 1 : 0,
        }}
      />
      
      {/* Outer Border Glowing Highlight */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 border border-[#A855F7]/25 rounded-3xl"
        style={{
          maskImage: `radial-gradient(150px circle at ${coords.x}px ${coords.y}px, black 30%, transparent 100%)`,
          WebkitMaskImage: `radial-gradient(150px circle at ${coords.x}px ${coords.y}px, black 30%, transparent 100%)`,
          opacity: isHovered ? 1 : 0,
        }}
      />

      <div className="relative z-10">
        <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#A855F7] mb-6 shadow-inner">
          {icon}
        </div>
        <h3 className="font-sora text-xl font-bold tracking-tight text-white mb-3">
          {title}
        </h3>
        <p className="font-inter text-sm text-white/50 leading-relaxed font-light">
          {description}
        </p>
      </div>

      <div className="relative z-10 w-full flex justify-end font-space text-[10px] tracking-[0.2em] text-[#6D28FF] font-semibold uppercase pointer-events-none">
        System 0{index + 1}
      </div>
    </motion.div>
  );
}

export default function About() {
  const points = [
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "Growth-Focused Marketing",
      description: "We optimize full-funnel marketing campaigns to drive actual revenue growth. Every dollar spent is backed by direct-response mathematics and performance attribution.",
    },
    {
      icon: <Brain className="w-5 h-5" />,
      title: "AI-Powered Strategies",
      description: "Harnessing deep neural networks and automated logic to build highly targeted audiences, predict market trends, and personalize customer pathways at massive scale.",
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Cinematic Branding",
      description: "We shape raw brand identity into luxury consumer experiences. Our graphic, motion, and digital design language makes your brand feel premium, distinct, and highly desirable.",
    },
    {
      icon: <Target className="w-5 h-5" />,
      title: "Performance Marketing",
      description: "Algorithmic bidding models and high-tempo creative iteration designed to crush acquisition costs and scale conversions across Google, Meta, and emergent networks.",
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Long-Term Partnerships",
      description: "We don't operate as a transactional vendor. We embed directly with your leadership team as equity-aligned growth engineers, focusing on long-term enterprise value.",
    },
  ];

  return (
    <section id="about" className="relative py-24 md:py-32 bg-[#050505] overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[35vw] h-[35vw] ambient-glow-purple opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 items-end">
          <div className="lg:col-span-7">
            <span className="font-space text-xs md:text-sm tracking-[0.6em] text-[#6D28FF] uppercase font-bold mb-4 block">
              Architecting Growth
            </span>
            <h2 className="font-sora text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase leading-[1.15]">
              We help elite brands <br />
              scale beyond the horizon.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-inter text-base text-white/55 leading-relaxed font-light">
              Elevate Horizon is a hybrid marketing and technology agency. We discard outdated branding playbooks in favor of mathematical scale, creative excellence, and cognitive AI systems. We craft digital artifacts that convert attention into equity.
            </p>
          </div>
        </div>

        {/* Interactive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((point, index) => (
            <AboutCard
              key={index}
              icon={point.icon}
              title={point.title}
              description={point.description}
              index={index}
            />
          ))}
          
          {/* Sixth Call to Action card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between p-8 rounded-3xl bg-gradient-to-br from-[#6D28FF]/10 to-[#7C3AED]/0 border border-[#6D28FF]/20 relative overflow-hidden h-[320px]"
          >
            <div className="absolute inset-0 bg-[#A855F7]/5 filter blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <span className="font-space text-[10px] tracking-[0.4em] text-[#A855F7] uppercase font-bold mb-3 block">
                Next-Gen Agency
              </span>
              <h3 className="font-sora text-2xl font-semibold text-white tracking-tight leading-snug mb-4">
                Ready to elevate <br />your parameters?
              </h3>
              <p className="font-inter text-sm text-white/45 font-light leading-relaxed">
                Connect with our lead strategists for a bespoke audit of your acquisition systems and creative architecture.
              </p>
            </div>
            
            <a
              href="#contact"
              className="relative z-10 btn-premium w-full py-4 text-xs font-semibold tracking-widest uppercase hover:scale-100"
            >
              Request Systems Audit
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
