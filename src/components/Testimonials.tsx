"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Quote } from "lucide-react";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  metric: string;
  metricLabel: string;
}

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const testimonials: Testimonial[] = [
    {
      quote: "Elevate Horizon completely rebuilt our cloud interface and orchestrated our performance campaigns. Our customer acquisition scaled by 340% in less than 90 days, while lowering CAC by 28%. Their technical expertise and design calibre are unmatched.",
      author: "Dr. Adrian Vance",
      role: "Chief Executive Officer",
      company: "Aether Dynamics",
      metric: "+340%",
      metricLabel: "Acquisition Scale",
    },
    {
      quote: "Their mathematical approach to growth modeling allowed us to deploy venture capital into organic channels with high predictability. They designed a gorgeous web system and integrated attribution webhooks that streaming real-time cohort value.",
      author: "Marcus Sterling",
      role: "Managing Partner",
      company: "Vesper Capital",
      metric: "4.2x",
      metricLabel: "ROAS Attributed",
    },
    {
      quote: "Minimalist luxury branding is extremely difficult to translate into web architectures. Elevate Horizon delivered a digital showroom that feels elegant and expensive. Our online direct fragrance orders doubled within two months of launch.",
      author: "Emi Henderson",
      role: "Founder & Creative Director",
      company: "Komorebi Fragrances",
      metric: "105%",
      metricLabel: "DTC Revenue Increase",
    },
    {
      quote: "The electric hypercar configurator built by their engineering team is a visual masterpiece. Staggering frame-by-frame asset optimization meant the platform loaded instantly on mobile devices, boosting pre-order conversions immediately.",
      author: "Stefan Vossen",
      role: "Director of Digital Systems",
      company: "Titan Auto",
      metric: "+48%",
      metricLabel: "Pre-Order Conversion",
    },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const calculateScrollWidth = () => {
      return track.scrollWidth - window.innerWidth;
    };

    // Horizontal scroll timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        pin: true,
        scrub: 1, // Smooth scrolling scrub
        start: "top top",
        end: () => `+=${track.scrollWidth}`,
        invalidateOnRefresh: true,
      },
    });

    tl.to(track, {
      x: () => -calculateScrollWidth(),
      ease: "none",
    });

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative bg-[#0B0B0B] border-y border-white/5 overflow-hidden w-full"
      id="testimonials"
    >
      {/* Pinned horizontal viewport */}
      <div className="h-screen w-full flex flex-col justify-center relative overflow-hidden">
        
        {/* Ambient Lights */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[50vw] h-[50vw] ambient-glow-purple opacity-10 pointer-events-none" />
        
        {/* Header Block inside pinned viewport */}
        <div className="max-w-7xl mx-auto px-6 w-full mb-12 relative z-10 select-none">
          <span className="font-space text-xs md:text-sm tracking-[0.6em] text-[#A855F7] uppercase font-bold mb-4 block glow-text-purple">
            Endorsements
          </span>
          <h2 className="font-sora text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase leading-tight">
            Client Valuations
          </h2>
        </div>

        {/* Testimonials horizontal scroll track */}
        <div
          ref={trackRef}
          className="flex gap-8 pl-6 pr-[20vw] relative z-10 w-max"
          style={{ willChange: "transform" }}
        >
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="w-[85vw] sm:w-[500px] md:w-[600px] flex-shrink-0 glass-card p-8 md:p-12 rounded-3xl border border-white/5 flex flex-col justify-between h-[420px] md:h-[450px]"
              data-cursor="DRAG"
            >
              <div>
                {/* Quote header info */}
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#6D28FF]">
                    <Quote className="w-5 h-5 fill-current" />
                  </div>
                  <div className="text-right">
                    <span className="font-sora text-3xl md:text-4xl font-extrabold text-[#A855F7] block tracking-tight">
                      {t.metric}
                    </span>
                    <span className="font-space text-[9px] tracking-widest text-white/40 uppercase font-semibold">
                      {t.metricLabel}
                    </span>
                  </div>
                </div>

                <p className="font-inter text-sm md:text-base text-white/70 leading-relaxed font-light italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="border-t border-white/5 pt-6 flex justify-between items-center">
                <div>
                  <h4 className="font-sora text-sm md:text-base font-bold text-white">
                    {t.author}
                  </h4>
                  <span className="font-inter text-[10px] sm:text-xs text-white/40 font-light block">
                    {t.role}
                  </span>
                </div>
                <span className="font-space text-[10px] tracking-[0.2em] text-[#6D28FF] font-semibold uppercase">
                  {t.company}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
