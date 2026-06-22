"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface StatItemProps {
  number: number;
  suffix: string;
  label: string;
  sublabel: string;
  delay: number;
}

function StatCounter({ number, suffix, label, sublabel, delay }: StatItemProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let active = true;
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepTime = duration / steps;
    let step = 0;

    const easeOutQuad = (t: number) => t * (2 - t);

    const timer = setInterval(() => {
      if (!active) return;
      step++;
      const progress = step / steps;
      const eased = easeOutQuad(progress);
      setCount(Math.floor(eased * number));

      if (step >= steps) {
        setCount(number);
        clearInterval(timer);
      }
    }, stepTime);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [isInView, number]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center text-center p-8 relative group"
    >
      {/* Decorative vertical separator (visible on desktop) */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 h-1/2 w-[1px] bg-white/5 hidden lg:block last:hidden" />

      {/* Pulsing Back Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[#6D28FF]/5 rounded-full filter blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      <h3 className="font-sora text-6xl sm:text-7xl font-extrabold tracking-tight mb-4 select-none">
        <span
          ref={ref}
          className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-[#6D28FF] glow-text-silver"
        >
          {count}
        </span>
        <span className="text-[#A855F7]">{suffix}</span>
      </h3>
      
      <span className="font-space text-xs font-bold tracking-[0.3em] text-white uppercase mb-2">
        {label}
      </span>
      
      <span className="font-inter text-xs text-white/40 font-light max-w-[200px]">
        {sublabel}
      </span>
    </motion.div>
  );
}

export default function WhyChooseUs() {
  const stats = [
    {
      number: 150,
      suffix: "+",
      label: "Projects Orchestrated",
      sublabel: "Bespoke digital platforms, growth funnels, and enterprise architectures.",
      delay: 0.1,
    },
    {
      number: 30,
      suffix: "M+",
      label: "Audience Reach",
      sublabel: "Targeted digital impressions managed across global channels.",
      delay: 0.2,
    },
    {
      number: 98,
      suffix: "%",
      label: "Retention Rate",
      sublabel: "Client retention rate, reflecting equity-aligned partnerships.",
      delay: 0.3,
    },
    {
      number: 5,
      suffix: "+",
      label: "Years Engineering",
      sublabel: "Pioneering high-tempo data attribution models and AI marketing.",
      delay: 0.4,
    },
  ];

  return (
    <section className="relative py-24 bg-[#050505] overflow-hidden">
      {/* Glow ambient background lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[20vw] bg-[#6D28FF]/3 filter blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Subtle Section Divider Line */}
        <div className="w-full h-[1px] bg-white/5 mb-24" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCounter
              key={index}
              number={stat.number}
              suffix={stat.suffix}
              label={stat.label}
              sublabel={stat.sublabel}
              delay={stat.delay}
            />
          ))}
        </div>

        <div className="w-full h-[1px] bg-white/5 mt-24" />
      </div>
    </section>
  );
}
