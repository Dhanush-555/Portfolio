"use client";

import { useState, useEffect } from "react";
import { NavBar } from "@/components/NavBar";
import { Hero } from "@/components/sections/Hero";
import { CanvasSequence } from "@/components/CanvasSequence";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/Footer";
import { LoadingScreen } from "@/components/LoadingScreen";

export default function Home() {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Minimum loading time for smooth transition
  useEffect(() => {
    if (loadingProgress >= 100) {
      const timer = setTimeout(() => {
        setIsLoading(false);
        // Enable scrolling once loaded
        document.body.style.overflow = "auto";
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      // Disable scrolling while loading
      document.body.style.overflow = "hidden";
    }
  }, [loadingProgress]);

  return (
    <main className="bg-background text-foreground min-h-screen">
      <LoadingScreen progress={loadingProgress} isLoading={isLoading} />
      
      <NavBar />
      
      <div className={`${isLoading ? "opacity-0" : "opacity-100"} transition-opacity duration-1000`}>
        {/* 1. Cinematic Hero with actual text */}
        <Hero />
        
        {/* 2. Angel Wing / Cinematic Scroll Transition with Progress Reporting */}
        <CanvasSequence onProgress={(p) => setLoadingProgress(p)} />
        
        {/* 3. The rest of the actual portfolio */}
        <div className="relative z-20 bg-background">
          <About />
          <Projects />
          <Skills />
          <Experience />
          <Contact />
          <Footer />
        </div>
      </div>
    </main>
  );
}
