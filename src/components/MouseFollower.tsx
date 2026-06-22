"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function MouseFollower() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoverText, setHoverText] = useState("");
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Disable custom cursor on touch devices
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Show cursor on first mouse move
    setIsVisible(true);

    // GSAP quickTo is optimized for 60fps rendering of cursor properties
    const dotXTo = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3.out" });
    const dotYTo = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3.out" });
    
    const ringXTo = gsap.quickTo(ring, "x", { duration: 0.2, ease: "power3.out" });
    const ringYTo = gsap.quickTo(ring, "y", { duration: 0.2, ease: "power3.out" });

    const handleMouseMove = (e: MouseEvent) => {
      // Offset by half of cursor width/height to center them
      dotXTo(e.clientX - 4);
      dotYTo(e.clientY - 4);

      ringXTo(e.clientX - 20);
      ringYTo(e.clientY - 20);
    };

    const handleMouseLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.3 });
    };

    const handleMouseEnter = () => {
      gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
    };

    // Listen to hover events for expansion and custom text
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check if target or parent has interactive attributes
      const hoverAction = target.closest("[data-cursor]");
      const magneticAction = target.closest("[data-magnetic]");

      if (hoverAction) {
        setIsHovered(true);
        const text = hoverAction.getAttribute("data-cursor");
        setHoverText(text || "");
        
        // Expand ring and dot
        gsap.to(ring, {
          width: 80,
          height: 80,
          x: e.clientX - 40,
          y: e.clientY - 40,
          backgroundColor: "rgba(109, 40, 255, 0.1)",
          borderColor: "rgba(168, 85, 247, 0.8)",
          boxShadow: "0 0 20px rgba(109, 40, 255, 0.3)",
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
        
        gsap.to(dot, {
          scale: 0,
          duration: 0.2,
          overwrite: "auto",
        });

        // Expanded coordinates handled by gsap.to below
      } else if (magneticAction) {
        // Subtle magnetic expand
        gsap.to(ring, {
          width: 50,
          height: 50,
          x: e.clientX - 25,
          y: e.clientY - 25,
          borderColor: "rgba(109, 40, 255, 0.8)",
          boxShadow: "0 0 10px rgba(109, 40, 255, 0.2)",
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      } else {
        // Reset to default
        setIsHovered(false);
        setHoverText("");
        
        gsap.to(ring, {
          width: 40,
          height: 40,
          x: e.clientX - 20,
          y: e.clientY - 20,
          backgroundColor: "transparent",
          borderColor: "rgba(255, 255, 255, 0.2)",
          boxShadow: "none",
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });

        gsap.to(dot, {
          scale: 1,
          duration: 0.2,
          overwrite: "auto",
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseover", handleMouseOver);

    // Hide normal cursor
    document.body.classList.add("cursor-none");

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleMouseOver);
      document.body.classList.remove("cursor-none");
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-10 h-10 border border-white/20 rounded-full pointer-events-none z-50 flex items-center justify-center text-center overflow-hidden transition-opacity duration-300"
        style={{
          transform: "translate3d(0px, 0px, 0px)",
          willChange: "transform, width, height",
        }}
      >
        <span className="font-space text-[8px] font-bold tracking-[0.2em] uppercase text-white scale-90 whitespace-nowrap select-none">
          {hoverText}
        </span>
      </div>

      {/* Inner Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-[#A855F7] rounded-full pointer-events-none z-50 shadow-[0_0_8px_#A855F7] transition-opacity duration-300"
        style={{
          transform: "translate3d(0px, 0px, 0px)",
          willChange: "transform",
        }}
      />
    </>
  );
}
