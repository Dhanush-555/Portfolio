"use client";

import { motion } from "framer-motion";
import { Globe, Cloud, Terminal, Database } from "lucide-react";

const skills = [
  { name: "Cloud Infrastructure (AWS)", level: 90, icon: <Cloud size={18} /> },
  { name: "Networking (Subnetting/Routing)", level: 85, icon: <Globe size={18} /> },
  { name: "Linux & Security Tools", level: 80, icon: <Terminal size={18} /> },
  { name: "Database (MySQL/SQL)", level: 85, icon: <Database size={18} /> },
];

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-b from-primary/5 to-transparent blur-3xl -z-10" />
      
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-black font-heading mb-4">
            About <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary text-glow">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-lg text-foreground/80 leading-relaxed"
          >
            <p>
              I am a dedicated <strong className="text-primary">Cloud Engineer</strong> and AWS Solutions Architect. With a strong foundation in scalable infrastructure, networking, and security, I design resilient systems that power modern digital enterprises.
            </p>
            <p>
              My expertise lies in optimizing <strong className="text-secondary">AWS environments</strong>, mastering Linux systems, and ensuring network integrity through advanced routing and security auditing. I am passionate about bridging business strategy with technical infrastructure excellence.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-6 mt-6 border-t border-white/10">
              <div>
                <h4 className="text-3xl font-black text-white text-glow mb-2">1+</h4>
                <p className="text-sm font-medium text-primary">Years Experience</p>
              </div>
              <div>
                <h4 className="text-3xl font-black text-white text-glow mb-2">10+</h4>
                <p className="text-sm font-medium text-secondary">Projects Completed</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, staggerChildren: 0.2 }}
            className="glass p-8 rounded-3xl"
          >
            <h3 className="text-2xl font-bold font-heading mb-8">Core Proficiencies</h3>
            
            <div className="space-y-8">
              {skills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold flex items-center gap-2 text-foreground/90">
                      <span className="text-primary">{skill.icon}</span> {skill.name}
                    </span>
                    <span className="text-primary font-bold">{skill.level}%</span>
                  </div>
                  <div className="h-3 bg-black/40 rounded-full overflow-hidden border border-white/5 relative">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-secondary rounded-full shadow-[0_0_15px_rgba(255,255,255,0.4)]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
