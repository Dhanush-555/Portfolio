"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Typewriter } from "../Typewriter";
import { MagneticButton } from "../MagneticButton";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Advanced Motion Transforms (Apple-Style)
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.3]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 0.8], [1, 0.5, 0]);
  
  // The "Deep Zoom" - Headline expands and flies past the viewer
  const headlineScale = useTransform(scrollYProgress, [0, 0.8], [1, 1.8]);
  const letterSpacing = useTransform(scrollYProgress, [0, 0.8], ["0em", "0.2em"]);
  
  // Exposure Shift - Dims as you go deeper into the clouds (Brighter than before)
  const brightness = useTransform(scrollYProgress, [0, 1], ["brightness(1.0)", "brightness(0.6)"]);
  const sunY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <section 
      ref={ref} 
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-black flex items-center justify-center pt-20"
    >
      {/* Background Video with Dynamic Exposure & Parallax */}
      <motion.div style={{ y, filter: brightness }} className="absolute inset-0 w-full h-full z-0">
        <div className="absolute inset-0 bg-black/20 z-10" />
        <motion.video 
          style={{ scale: videoScale }}
          src="/assert/hero-cloud.mp4" 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover pointer-events-none"
        />
      </motion.div>

      {/* Glowing Sun (Atmospheric) */}
      <motion.div 
        style={{ y: sunY, opacity: useTransform(scrollYProgress, [0, 0.8], [0.4, 0]) }}
        className="absolute top-1/3 right-[15%] w-64 h-64 bg-amber-500 rounded-full blur-[120px] z-0 mix-blend-screen pointer-events-none"
      />
      <motion.div 
        style={{ y: sunY }}
        className="absolute top-[35%] right-[18%] w-32 h-32 bg-white rounded-full blur-[50px] opacity-60 z-0 mix-blend-screen pointer-events-none"
      />

      {/* Seamless Transition Gradient (Bottom) - Smaller & More Transparent */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-black to-transparent z-10 pointer-events-none" />

      {/* Actual Portfolio Content with Cinematic Transitions */}
      <motion.div 
        style={{ opacity, scale: headlineScale }}
        className="relative z-20 text-center max-w-5xl px-6 flex flex-col items-center justify-center"
      >
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-sm md:text-base font-light text-zinc-400 mb-4 tracking-[0.6em] uppercase"
        >
          Welcome to my Portfolio
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          style={{ letterSpacing }}
          className="text-6xl md:text-9xl font-black font-heading mb-6 tracking-tighter drop-shadow-[0_0_25px_rgba(255,255,255,0.3)] uppercase"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-500 text-glow">
            Dhanush R
          </span>
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="h-16 md:h-20 mb-8 text-2xl md:text-4xl font-light text-zinc-400 tracking-wide"
        >
          <Typewriter 
            texts={[
              "Cloud Computing Engineer",
              "AWS Solutions Architect",
              "Network Security Expert",
              "Linux Administrator"
            ]} 
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-8"
        >
          <MagneticButton>
            <a 
              href="#projects"
              className="group relative px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-bold text-lg overflow-hidden transition-all hover:bg-white/20 hover:shadow-[0_0_40px_rgba(255,255,255,0.2)] inline-flex items-center gap-2"
            >
              <span>Explore Portfolio</span>
            </a>
          </MagneticButton>
        </motion.div>
      </motion.div>
    </section>
  );
}
