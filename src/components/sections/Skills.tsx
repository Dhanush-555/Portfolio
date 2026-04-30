"use client";

import { motion } from "framer-motion";
import { Server, Code, Database, Globe, Cloud, Shield, Terminal, Cpu } from "lucide-react";

const skillCategories = [
  {
    title: "Cloud & Infrastructure",
    icon: <Cloud className="text-zinc-300" size={24} />,
    skills: ["AWS", "Linux (RHEL/Ubuntu)", "Docker", "Cloud Architecture"],
    color: "from-zinc-500/20 to-zinc-400/20",
    borderHover: "hover:border-zinc-300/50"
  },
  {
    title: "Networking & OS",
    icon: <Globe className="text-zinc-400" size={24} />,
    skills: ["IP & Subnetting", "Switching & Routing", "OSI Model", "Linux Commands"],
    color: "from-zinc-600/20 to-zinc-500/20",
    borderHover: "hover:border-zinc-400/50"
  },
  {
    title: "Database Systems",
    icon: <Database className="text-zinc-200" size={24} />,
    skills: ["MS SQL", "MySQL", "NoSQL"],
    color: "from-zinc-400/20 to-zinc-200/20",
    borderHover: "hover:border-zinc-200/50"
  },
  {
    title: "Security & Pentesting",
    icon: <Shield className="text-white" size={24} />,
    skills: ["Burp Suite", "Nmap", "Bettercap", "Nikto"],
    color: "from-zinc-100/20 to-zinc-300/20",
    borderHover: "hover:border-white/50"
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-black font-heading mb-4">
            Technical <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary text-glow">Arsenal</span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
            A specialized overview of my expertise in cloud architecture, network security, and database administration.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              animate={{ y: [0, -5, 0] }}
              // Floating animation
              // @ts-ignore
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: index * 0.2 // Stagger the floating
              }}
              className={`glass p-8 rounded-3xl relative overflow-hidden group border border-white/5 transition-all duration-300 ${category.borderHover}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-black/40 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                  {category.icon}
                </div>
                
                <h3 className="text-xl font-bold font-heading mb-4">{category.title}</h3>
                
                <ul className="space-y-3">
                  {category.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-3 text-foreground/70 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/50 group-hover:bg-primary transition-colors" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
