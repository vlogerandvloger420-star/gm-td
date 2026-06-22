"use client";

import React, { useState } from "react";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import MouseFollower from "@/components/MouseFollower";
import HeroCanvas from "@/components/HeroCanvas";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isPreloaded, setIsPreloaded] = useState(false);

  const handlePreloadComplete = (loadedImages: HTMLImageElement[]) => {
    setImages(loadedImages);
    setIsPreloaded(true);
  };

  return (
    <>
      <MouseFollower />
      {!isPreloaded && <Preloader onComplete={handlePreloadComplete} />}
      
      {isPreloaded && (
        <SmoothScroll>
          <main className="relative bg-[#050505] w-full min-h-screen">
            <HeroCanvas images={images} />
            <About />
            <Services />
            <WhyChooseUs />
            <Portfolio />
            <Process />
            <Testimonials />
            <Contact />
            <Footer />
          </main>
        </SmoothScroll>
      )}
    </>
  );
}
