"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap } from "lucide-react";

const timelineItems = [
  {
    date: "Jan 2025 – Jan 2026",
    title: "Cloud Engineer",
    company: "GTEK TECHNO SOLUTION",
    description: "Spearheaded infrastructure management utilizing various AWS services. Handled end-to-end deployments ensuring high availability and scalability. Conducted security assessments and penetration testing to fortify cloud architectures.",
    icon: <Briefcase size={20} />,
    type: "work"
  },
  {
    date: "2021 – 2024",
    title: "Bachelor of Business Administration (BBA)",
    company: "VIT UNIVERSITY",
    description: "Completed professional business administration degree with a focus on management, strategic operations, and technical business integration.",
    icon: <GraduationCap size={20} />,
    type: "education"
  }
];

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="experience" className="py-32 relative overflow-hidden bg-black" ref={containerRef}>
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-black font-heading mb-6 tracking-tight">
            Professional <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-amber-500 text-glow">Journey</span>
          </h2>
          <p className="text-zinc-500 max-w-xl mx-auto font-light tracking-widest uppercase text-xs">
            Tracing the path of infrastructure & architecture
          </p>
        </motion.div>

        <div className="relative">
          {/* Central Vertical Line (The Path) */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-white/10">
            <motion.div 
              style={{ scaleY, originY: 0 }}
              className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-red-500 via-amber-500 to-transparent shadow-[0_0_15px_rgba(239,68,68,0.5)]"
            />
          </div>

          <div className="space-y-24">
            {timelineItems.map((item, index) => (
              <TimelineItem key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ item, index }: { item: typeof timelineItems[0]; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className={`relative flex items-center justify-between md:justify-normal w-full ${isEven ? "md:flex-row-reverse" : ""}`}
    >
      {/* Timeline Dot with Glow */}
      <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-3 h-3 bg-black border-2 border-red-500 rounded-full z-20 shadow-[0_0_10px_rgba(239,68,68,0.8)]">
        <div className="absolute inset-[-4px] rounded-full border border-red-500/30 animate-ping opacity-20" />
      </div>

      {/* Date (Floating) */}
      <div className={`hidden md:block absolute top-0 ${isEven ? "right-[calc(50%+2rem)]" : "left-[calc(50%+2rem)]"} text-amber-500 font-mono text-sm tracking-[0.2em]`}>
        {item.date}
      </div>

      {/* Content Card */}
      <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${isEven ? "md:pr-12" : "md:pl-12"}`}>
        <div className="glass p-8 rounded-2xl border border-white/5 hover:border-red-500/30 transition-all duration-500 group relative overflow-hidden">
          {/* Subtle Hover Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500 border border-red-500/20 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <div className="md:hidden text-amber-500/80 font-mono text-xs tracking-widest">
                {item.date}
              </div>
            </div>
            
            <h3 className="text-2xl font-bold font-heading text-white mb-1 group-hover:text-red-400 transition-colors">
              {item.title}
            </h3>
            <p className="text-amber-500/60 font-medium text-sm mb-4 uppercase tracking-widest">
              {item.company}
            </p>
            <p className="text-zinc-400 leading-relaxed font-light">
              {item.description}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
