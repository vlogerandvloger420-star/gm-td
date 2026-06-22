"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronDown } from "lucide-react";

interface HeroCanvasProps {
  images: HTMLImageElement[];
}

export default function HeroCanvas({ images }: HeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const dprRef = useRef(1);

  // Text overlay ScrollTrigger animation refs
  const titleRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current || images.length === 0) return;

    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set high-DPI scaling
    const updateCanvasSize = () => {
      const rect = containerRef.current!.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      dprRef.current = dpr;

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;

      // Force redraw on resize
      lastDrawnFrameRef.current = -1;
    };

    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);

    // Draw frame function
    const drawFrame = (frameIdx: number) => {
      const img = images[frameIdx];
      if (!img) return;

      const dpr = dprRef.current;
      const canvasWidth = canvas.width / dpr;
      const canvasHeight = canvas.height / dpr;

      const imgWidth = img.width;
      const imgHeight = img.height;

      // Fit: Cover (fill screen)
      const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
      const newWidth = imgWidth * scale;
      const newHeight = imgHeight * scale;

      const x = (canvasWidth - newWidth) / 2;
      const y = (canvasHeight - newHeight) / 2;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(img, x, y, newWidth, newHeight);
      ctx.restore();

      lastDrawnFrameRef.current = frameIdx;
    };

    // Draw initial frame
    drawFrame(0);

    // GSAP ScrollTrigger to track scroll progress
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "+=250%", // Pins for 2.5 viewports
      pin: true,
      scrub: true,
      onUpdate: (self) => {
        // Map progress to frames (0 to 191)
        targetFrameRef.current = self.progress * (images.length - 1);
      },
    });

    // Custom requestAnimationFrame loop for smooth damping (lerp)
    let animId: number;
    const tick = () => {
      const target = targetFrameRef.current;
      const current = currentFrameRef.current;
      
      // Calculate delta
      const diff = target - current;

      if (Math.abs(diff) > 0.001) {
        // Damping factor (0.08 for smooth, natural deceleration)
        currentFrameRef.current += diff * 0.08;
      } else {
        currentFrameRef.current = target;
      }

      const frameToDraw = Math.round(currentFrameRef.current);

      // Only draw if frame index changed or forced
      if (frameToDraw !== lastDrawnFrameRef.current) {
        drawFrame(frameToDraw);
      }

      animId = requestAnimationFrame(tick);
    };

    tick();

    // Text Overlay Animation linked to scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=250%",
        scrub: 0.5,
      }
    });

    // Fade out first elements, fade in logo or other details
    tl.to(titleRef.current, { opacity: 0, y: -80, filter: "blur(10px)", ease: "power2.inOut" }, 0)
      .to(ctaRef.current, { opacity: 0, y: -40, filter: "blur(10px)", ease: "power2.inOut" }, 0)
      .to(scrollIndicatorRef.current, { opacity: 0, y: 20, ease: "power2.inOut" }, 0);

    return () => {
      window.removeEventListener("resize", updateCanvasSize);
      trigger.kill();
      tl.kill();
      cancelAnimationFrame(animId);
    };
  }, [images]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden bg-[#050505] flex items-center justify-center"
      id="hero"
    >
      {/* Scroll Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
      />

      {/* Vignette Overlay for Cinematic Feel */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/40 z-10" />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_30%,#050505_95%)] z-10" />

      {/* Floating Ambient Lights */}
      <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] ambient-glow-purple opacity-30 pointer-events-none z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[45vw] h-[45vw] ambient-glow-violet opacity-25 pointer-events-none z-10 animate-pulse-slow" />

      {/* Hero Typography Overlay */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center px-4 max-w-5xl h-full select-none">
        
        <div ref={titleRef} className="will-change-transform">
          <span className="font-space text-xs md:text-sm tracking-[0.6em] text-[#A855F7] uppercase font-semibold mb-6 block glow-text-purple animate-pulse-slow">
            Elevate Horizon
          </span>
          <h1 className="font-sora text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tight text-white mb-6 leading-[1.1] uppercase">
            Scale Beyond <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-[#D1D5DB] to-[#7C3AED]">
              Limits
            </span>
          </h1>
          <p className="font-inter text-sm sm:text-lg md:text-xl text-white/60 max-w-2xl mx-auto font-light leading-relaxed tracking-wide mb-12">
            We engineer premium digital experiences, AI-driven growth models, and cinematic architectures for high-growth enterprises.
          </p>
        </div>

        {/* CTA Buttons - Interactive and Magnetic */}
        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center pointer-events-auto will-change-transform"
        >
          <a
            href="#contact"
            className="btn-premium px-8 py-4 text-sm font-semibold tracking-wider uppercase group"
          >
            <span>Book a Strategy Call</span>
            <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="#portfolio"
            className="px-8 py-4 text-sm font-semibold tracking-wider uppercase bg-[#0B0B0B]/80 hover:bg-[#121212] border border-white/10 hover:border-white/20 text-white rounded-full transition-all duration-300 backdrop-blur-md shadow-lg"
          >
            View Our Work
          </a>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-white/30 hover:text-white/60 transition-colors duration-300 cursor-pointer pointer-events-auto select-none"
        onClick={() => {
          const aboutSection = document.getElementById("about");
          if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: "smooth" });
          }
        }}
      >
        <span className="font-space text-[9px] tracking-[0.4em] uppercase mb-2">
          Scroll to explore
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </div>
    </div>
  );
}
