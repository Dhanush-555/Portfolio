"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function AscensionSection() {
  const ref = useRef<HTMLDivElement>(null);
  
  // Track scroll progress through this specific section
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Ascension Animations
  const opacity = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.2]);
  const y = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  
  // Intense glow effect that grows as you scroll deeper
  const glowOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0, 1, 0]);

  return (
    <section ref={ref} className="relative h-[150vh] w-full bg-black flex items-center justify-center overflow-hidden">
      
      {/* Background ambient light */}
      <motion.div 
        style={{ opacity: glowOpacity }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div className="w-[800px] h-[800px] bg-amber-500/20 rounded-full blur-[150px]" />
      </motion.div>

      {/* The Angel Wing */}
      <motion.div 
        style={{ opacity, scale, y }}
        className="relative z-10 w-full max-w-4xl flex flex-col items-center justify-center px-6"
      >
        {/* Placeholder styling since the user needs to add the image */}
        <div className="relative w-full aspect-square md:aspect-video flex items-center justify-center">
          <img 
            src="/angel-wing.png" 
            alt="Angel Wing Ascension" 
            className="w-full h-full object-contain drop-shadow-[0_0_50px_rgba(251,191,36,0.8)] mix-blend-screen"
            onError={(e) => {
              // Fallback if image isn't placed yet
              e.currentTarget.style.display = 'none';
              const parent = e.currentTarget.parentElement;
              if (parent) {
                const text = document.createElement('div');
                text.className = "text-amber-500/80 border border-amber-500/30 p-12 rounded-3xl backdrop-blur-md text-center text-xl font-bold font-heading";
                text.innerHTML = "Please save your image as<br/><code>public/angel-wing.png</code><br/><span class='text-sm font-normal text-white/50'>(Image will auto-glow & scale here)</span>";
                parent.appendChild(text);
              }
            }}
          />
        </div>

        <motion.p 
          style={{ opacity: glowOpacity }}
          className="mt-12 text-2xl md:text-4xl font-heading font-light tracking-widest text-amber-100 text-center drop-shadow-[0_0_15px_rgba(251,191,36,0.8)]"
        >
          ELEVATION INITIALIZED
        </motion.p>
      </motion.div>
    </section>
  );
}
