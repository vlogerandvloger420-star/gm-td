"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  onComplete: (images: HTMLImageElement[]) => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const totalFrames = 192;
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    // To prevent getting stuck, we set a safety timeout
    const safetyTimeout = setTimeout(() => {
      if (loadedCount < totalFrames && loadedCount > 20) {
        console.warn("Preloader: Safety timeout triggered. Proceeding with partially loaded frames.");
        setIsLoaded(true);
        setTimeout(() => {
          onComplete(loadedImages);
        }, 800);
      }
    }, 15000); // 15 seconds safety limit

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      const frameStr = String(i).padStart(5, "0");
      img.src = `/frames/frame_${frameStr}.png`;

      const handleLoad = () => {
        loadedCount++;
        const currentProgress = Math.round((loadedCount / totalFrames) * 100);
        setProgress(currentProgress);

        if (loadedCount === totalFrames) {
          clearTimeout(safetyTimeout);
          setIsLoaded(true);
          // Small delay before transition for premium visual feel
          setTimeout(() => {
            onComplete(loadedImages);
          }, 1000);
        }
      };

      img.onload = handleLoad;
      img.onerror = () => {
        console.error(`Failed to load frame_${frameStr}.png`);
        handleLoad(); // Increment count to prevent hang
      };

      loadedImages.push(img);
    }

    return () => clearTimeout(safetyTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(20px)", scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] select-none"
        >
          {/* Ambient Purple Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] ambient-glow-purple pointer-events-none opacity-40 animate-pulse-slow" />

          {/* Branding Content */}
          <div className="relative z-10 flex flex-col items-center max-w-md w-full px-6">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-space text-3xl md:text-4xl font-light tracking-[0.3em] text-white uppercase text-center mb-2"
            >
              Elevate Horizon
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-inter text-xs tracking-[0.4em] text-white uppercase text-center mb-12"
            >
              Brand Architectures & Growth Systems
            </motion.p>

            {/* Custom Cinematic Progress Bar */}
            <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden relative mb-4">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.1 }}
                className="h-full bg-gradient-to-r from-[#6D28FF] to-[#A855F7] shadow-[0_0_8px_#A855F7]"
              />
            </div>

            {/* Progress Percentage */}
            <div className="flex justify-between w-full font-space text-[10px] tracking-[0.2em] text-white/40 uppercase">
              <span>System Initializing</span>
              <motion.span className="text-white/80 font-medium">
                {progress}%
              </motion.span>
            </div>
          </div>

          {/* Luxury Minimal Footer */}
          <div className="absolute bottom-10 left-0 right-0 text-center font-space text-[9px] tracking-[0.4em] text-white/20 uppercase pointer-events-none">
            © 2026 ELEVATE HORIZON. ALL RIGHTS RESERVED.
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
