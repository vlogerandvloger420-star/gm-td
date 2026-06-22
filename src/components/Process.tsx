"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Eye, PenTool, Rocket, TrendingUp } from "lucide-react";

interface ProcessStep {
  number: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
}

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);

  const steps: ProcessStep[] = [
    {
      number: "01",
      icon: <Compass className="w-5 h-5" />,
      title: "Discover & Audit",
      subtitle: "Parameters Mapping",
      description: "We execute a complete diagnostics run on your acquisition pipelines, customer data points, and competitive vulnerabilities to identify leverage points.",
    },
    {
      number: "02",
      icon: <Eye className="w-5 h-5" />,
      title: "Strategy & Model",
      subtitle: "Algorithmic Growth Blueprint",
      description: "We map out a mathematical scaling model, creative asset playbooks, attribution frameworks, and budget allocation models across channels.",
    },
    {
      number: "03",
      icon: <PenTool className="w-5 h-5" />,
      title: "Design & Architect",
      subtitle: "Premium Asset Construction",
      description: "Our design team crafts luxury visuals, identity packs, copy assets, and responsive Next.js architectures that command focus and credibility.",
    },
    {
      number: "04",
      icon: <Rocket className="w-5 h-5" />,
      title: "Launch & Attribute",
      subtitle: "System Integration",
      description: "We initialize campaigns, inject tracking webhooks, launch web systems, and begin streaming real-time cohort data into our attribution engines.",
    },
    {
      number: "05",
      icon: <TrendingUp className="w-5 h-5" />,
      title: "Scale & Optimize",
      subtitle: "High-Frequency Iteration",
      description: "Through deep data analysis and rapid creative testing, we aggressively scale top-performing campaigns to increase market share and lower CAC.",
    },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const progressLine = progressLineRef.current;
    if (!section || !progressLine) return;

    // Timeline line progress animation
    const lineTimeline = gsap.fromTo(
      progressLine,
      { height: "0%" },
      {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 30%",
          end: "bottom 70%",
          scrub: true,
        },
      }
    );

    // Animate cards and dots based on scroll entry
    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      const dot = dotRefs.current[index];

      const trigger = ScrollTrigger.create({
        trigger: card,
        start: "top 65%",
        end: "bottom 35%",
        // Toggle class or animate properties when step is active
        onToggle: (self) => {
          if (self.isActive) {
            gsap.to(card, {
              opacity: 1,
              scale: 1,
              borderColor: "rgba(168, 85, 247, 0.3)",
              boxShadow: "0 0 30px rgba(109, 40, 255, 0.15)",
              duration: 0.4,
            });
            if (dot) {
              gsap.to(dot, {
                backgroundColor: "#A855F7",
                borderColor: "#A855F7",
                boxShadow: "0 0 15px #A855F7",
                scale: 1.2,
                duration: 0.4,
              });
            }
          } else {
            // Dimmed state when inactive
            gsap.to(card, {
              opacity: 0.3,
              scale: 0.98,
              borderColor: "rgba(255, 255, 255, 0.05)",
              boxShadow: "none",
              duration: 0.4,
            });
            if (dot) {
              gsap.to(dot, {
                backgroundColor: "#050505",
                borderColor: "rgba(255, 255, 255, 0.2)",
                boxShadow: "none",
                scale: 1,
                duration: 0.4,
              });
            }
          }
        },
      });

      // Cleanup ScrollTrigger for this card
      return () => trigger.kill();
    });

    return () => {
      lineTimeline.scrollTrigger?.kill();
      lineTimeline.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative py-24 md:py-32 bg-[#050505] overflow-hidden"
    >
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[45vw] h-[45vw] ambient-glow-purple opacity-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-28">
          <span className="font-space text-xs md:text-sm tracking-[0.6em] text-[#6D28FF] uppercase font-bold mb-4 block">
            Execution Flow
          </span>
          <h2 className="font-sora text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase leading-tight">
            Our Scaling Pipeline
          </h2>
          <p className="font-inter text-sm md:text-base text-white/50 leading-relaxed font-light mt-6">
            We follow a standardized, programmatic workflow to eliminate operational noise, assure creative high-fidelity, and deliver mathematical scale.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative pl-8 md:pl-24">
          
          {/* Static Track Line */}
          <div
            ref={lineRef}
            className="absolute left-[15px] md:left-[39px] top-0 bottom-0 w-[2px] bg-white/10"
          />

          {/* Active Glowing Progress Line */}
          <div
            ref={progressLineRef}
            className="absolute left-[15px] md:left-[39px] top-0 w-[2px] bg-gradient-to-b from-[#6D28FF] to-[#A855F7] shadow-[0_0_8px_#A855F7] origin-top"
            style={{ height: "0%" }}
          />

          {/* Timeline Steps */}
          <div className="space-y-16">
            {steps.map((step, index) => (
              <div key={index} className="relative flex flex-col md:flex-row gap-8 items-start">
                
                {/* Timeline Node Dot */}
                <div
                  ref={(el) => {
                    dotRefs.current[index] = el;
                  }}
                  className="absolute left-[-25px] md:left-[-19px] top-[14px] w-4 h-4 rounded-full border-2 border-white/20 bg-[#050505] z-20 transition-all duration-300 pointer-events-none"
                />

                {/* Step Number Column */}
                <div className="hidden md:block w-16 text-right font-space text-lg font-bold tracking-widest text-white/20 select-none">
                  {step.number}
                </div>

                {/* Step Detail Card */}
                <div
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className="flex-1 p-8 rounded-3xl bg-[#0B0B0B]/80 backdrop-blur-md border border-white/5 opacity-30 scale-[0.98] transition-all duration-500 relative"
                  style={{ willChange: "transform, opacity" }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#A855F7] shadow-inner">
                      {step.icon}
                    </div>
                    <div>
                      <span className="font-space text-[10px] tracking-[0.2em] text-[#6D28FF] font-semibold uppercase block">
                        {step.subtitle}
                      </span>
                      <h3 className="font-sora text-lg sm:text-xl font-bold tracking-tight text-white">
                        {step.title}
                      </h3>
                    </div>
                  </div>
                  
                  <p className="font-inter text-xs sm:text-sm text-white/50 font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
