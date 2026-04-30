"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";
import { GlowCard } from "../GlowCard";

const projects = [
  {
    id: 1,
    title: "Serverless Deployment",
    role: "Cloud Trainee",
    description: "Designed and deployed a secure serverless architecture using AWS Lambda, API Gateway, and DynamoDB with IAM least-privilege control and CloudFront optimization.",
    tech: ["AWS Lambda", "API Gateway", "DynamoDB", "S3", "CloudFront"],
    github: "#",
    live: "#",
    color: "from-amber-500/10 to-zinc-500/10",
    glowColor: "rgba(245, 158, 11, 0.15)",
    image: "/projects/serverless.png",
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    role: "Cloud Trainee",
    description: "Configured and deployed a scalable web application using AWS Elastic Beanstalk and RDS MySQL, ensuring high availability and secure data handling.",
    tech: ["Elastic Beanstalk", "RDS", "S3", "MySQL"],
    github: "#",
    live: "#",
    color: "from-blue-500/10 to-zinc-400/10",
    glowColor: "rgba(59, 130, 246, 0.15)",
    image: "/projects/ecommerce.png",
  },
  {
    id: 3,
    title: "Preethi Agencies",
    role: "Full-stack Developer",
    description: "A modern logistics order management application with a 3D interactive interface. Integrates Supabase for real-time data and Recharts for analytics.",
    tech: ["React", "Three.js", "Supabase", "Tailwind CSS"],
    github: "#",
    live: "#",
    color: "from-zinc-400/10 to-white/10",
    glowColor: "rgba(255, 255, 255, 0.15)",
    image: "/projects/logo.png",
  },
  {
    id: 4,
    title: "3D Beverage Showcase",
    role: "Front-end Developer",
    description: "An immersive 3D beverage showcase utilizing React, Vite, Framer Motion, and GSAP. Features high-end WebGL animations and a premium cinematic feel.",
    tech: ["React", "Three.js", "GSAP", "Framer Motion"],
    github: "#",
    live: "#",
    color: "from-white/10 to-zinc-500/10",
    glowColor: "rgba(255, 255, 255, 0.15)",
    image: "/projects/Beverage_can_transforms_202604202054_079.jpg",
  }
];

export function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });

  // Calculate the horizontal movement based on 4 projects (100 / 4 * 3 = 75%)
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section ref={containerRef} id="projects" className="relative h-[300vh] bg-black">
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        {/* Background Section Title */}
        <div className="absolute top-20 left-6 md:left-20 z-0 select-none pointer-events-none">
          <motion.h2 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-[12vw] font-black font-heading text-white/[0.02] uppercase leading-none blur-[2px]"
          >
            Work
          </motion.h2>
        </div>

        <motion.div style={{ x }} className="flex gap-8 px-6 md:px-20 h-[70vh]">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: any, index: number }) {
  return (
    <div className="relative w-[85vw] md:w-[40vw] flex-shrink-0 h-full">
      {/* Project Number Background - Now much more subtle */}
      <div className="absolute -top-12 -left-8 text-[18vw] font-black text-white/[0.015] z-0 pointer-events-none select-none blur-[4px]">
        0{index + 1}
      </div>

      <GlowCard glowColor={project.glowColor} className="h-full group flex flex-col">
        <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
        
        <div className="p-8 md:p-12 relative z-10 h-full flex flex-col justify-between">
          <div className="flex flex-col gap-6">
            <div className="w-full h-48 md:h-64 bg-black/50 rounded-xl relative overflow-hidden group-hover:border-primary/50 border border-transparent transition-colors">
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out opacity-60 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
            </div>

            <div>
              <h3 className="text-3xl md:text-4xl font-black font-heading mb-1 text-white group-hover:text-primary transition-colors uppercase tracking-tight">
                {project.title}
              </h3>
              <p className="text-amber-500/80 font-mono text-xs uppercase tracking-[0.3em] mb-4">
                Role: {project.role}
              </p>
              <p className="text-zinc-400 text-lg leading-relaxed max-w-xl">
                {project.description}
              </p>
            </div>
          </div>
          
          <div className="flex flex-col gap-8 mt-8">
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech: string) => (
                <span key={tech} className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs font-mono uppercase tracking-widest text-zinc-300">
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-8">
              <a href={project.live} className="flex items-center gap-3 text-sm font-bold text-white uppercase tracking-[0.2em] hover:text-primary transition-colors group/link">
                View Live <ExternalLink size={18} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
              </a>
              <a href={project.github} className="flex items-center gap-3 text-sm font-bold text-zinc-500 uppercase tracking-[0.2em] hover:text-white transition-colors">
                GitHub <FaGithub size={18} />
              </a>
            </div>
          </div>
        </div>
      </GlowCard>
    </div>
  );
}
