"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function CinematicHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
      {/* Parallax Background Video via YouTube */}
      <motion.div style={{ y }} className="absolute inset-0 w-full h-full z-0">
        <div className="absolute inset-0 bg-black/40 z-10" /> {/* Dark cinematic overlay */}
        <iframe
          src="https://www.youtube.com/embed/9W3WbPyxg7E?autoplay=1&mute=1&controls=0&loop=1&playlist=9W3WbPyxg7E&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&disablekb=1"
          allow="autoplay; encrypted-media"
          className="w-[150vw] h-[150vh] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 object-cover pointer-events-none"
        />
      </motion.div>

      {/* Glowing Sun (Off-center right) */}
      <motion.div 
        style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "30%"]) }}
        className="absolute top-1/3 right-[15%] w-64 h-64 bg-amber-500 rounded-full blur-[100px] opacity-60 z-0 mix-blend-screen pointer-events-none"
      />
      <motion.div 
        style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "30%"]) }}
        className="absolute top-[35%] right-[18%] w-32 h-32 bg-yellow-200 rounded-full blur-[50px] opacity-80 z-0 mix-blend-screen pointer-events-none"
      />

      {/* Cinematic Typography */}
      <motion.div 
        style={{ opacity, scale }}
        className="relative z-20 text-center max-w-5xl px-6 pointer-events-none"
      >
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black font-heading tracking-widest leading-tight"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-amber-100 to-amber-600 drop-shadow-[0_0_30px_rgba(251,191,36,0.6)]">
            WE BUILT WINGS
          </span>
          <br />
          <span className="text-2xl md:text-4xl lg:text-5xl text-white/80 font-light tracking-widest mt-6 block uppercase">
            To touch what burns forever
          </span>
        </motion.h1>
      </motion.div>
    </section>
  );
}
