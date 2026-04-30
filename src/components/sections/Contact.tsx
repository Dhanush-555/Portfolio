"use client";
import * as React from "react";

import { motion } from "framer-motion";
import { Mail, Send, MapPin, Globe } from "lucide-react";
import { GlowCard } from "../GlowCard";
import { MagneticButton } from "../MagneticButton";

export function Contact() {
  const [status, setStatus] = React.useState<"idle" | "sending" | "success">("idle");

  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-black">
      {/* Network Grid Background Effect */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-500/5 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <h2 className="text-6xl md:text-8xl font-black font-heading mb-6 tracking-tighter uppercase">
            System <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-amber-500 text-glow">Uplink</span>
          </h2>
          <p className="text-zinc-500 max-w-2xl mx-auto text-sm font-mono tracking-[0.3em] uppercase">
            Establishing secure communication protocols
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div className="space-y-4">
              <h3 className="text-4xl font-black font-heading text-white uppercase tracking-tight">Let's connect.</h3>
              <p className="text-zinc-400 text-lg font-light leading-relaxed max-w-md">
                Whether you're looking to discuss cloud architecture, network security, or a new venture, my uplink is always open.
              </p>
            </div>
            
            <div className="space-y-8">
              <MagneticButton>
                <a href="mailto:rameshdhanush2003@gmail.com" className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-red-500 group-hover:bg-red-500 group-hover:text-white transition-all duration-500 group-hover:shadow-[0_0_20_rgba(239,68,68,0.3)]">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest mb-1">Secure Channel</p>
                    <p className="text-xl font-bold text-white group-hover:text-red-400 transition-colors">rameshdhanush2003@gmail.com</p>
                  </div>
                </a>
              </MagneticButton>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-amber-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest mb-1">Base Location</p>
                  <p className="text-xl font-bold text-white">Chennai, India</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-500">
                  <Globe size={24} />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest mb-1">Availability</p>
                  <p className="text-xl font-bold text-white">Global Deployment</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <GlowCard className="p-10 border-white/5" glowColor="rgba(239, 68, 68, 0.1)">
              {status === "success" ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-[400px] flex flex-col items-center justify-center text-center space-y-6"
                >
                  <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                    <Send size={40} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black font-heading text-white uppercase mb-2">Transmission Successful</h3>
                    <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest leading-relaxed">
                      Your payload has been delivered.<br />Redirecting to secure terminal...
                    </p>
                  </div>
                  <button 
                    onClick={() => setStatus("idle")}
                    className="text-xs font-mono text-red-500 border-b border-red-500/30 pb-1 hover:text-white transition-colors"
                  >
                    Reset Uplink
                  </button>
                </motion.div>
              ) : (
                <form 
                  className="space-y-8 flex flex-col" 
                  onSubmit={(e) => {
                    e.preventDefault();
                    setStatus("sending");
                    
                    const formData = new FormData(e.currentTarget);
                    const subject = formData.get('subject');
                    const body = formData.get('body');
                    
                    setTimeout(() => {
                      setStatus("success");
                      window.location.href = `mailto:rameshdhanush2003@gmail.com?subject=${encodeURIComponent(subject as string)}&body=${encodeURIComponent(body as string)}`;
                    }, 1500);
                  }}
                >
                  <div className="space-y-3">
                    <label htmlFor="subject" className="text-xs font-mono uppercase tracking-widest text-zinc-500">Subject Protocol</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      placeholder="INITIATE CONTACT"
                      className="w-full px-6 py-4 bg-white/[0.02] border border-white/10 rounded-xl focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 transition-all text-white font-mono placeholder:text-zinc-700 uppercase"
                      required
                    />
                  </div>
                  <div className="space-y-3">
                    <label htmlFor="body" className="text-xs font-mono uppercase tracking-widest text-zinc-500">Transmission Payload</label>
                    <textarea
                      id="body"
                      name="body"
                      rows={5}
                      placeholder="ENTER MESSAGE DATA..."
                      className="w-full px-6 py-4 bg-white/[0.02] border border-white/10 rounded-xl focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 transition-all resize-none text-white font-mono placeholder:text-zinc-700"
                      required
                    />
                  </div>
                  
                  <MagneticButton className="w-full">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="w-full py-5 bg-white text-black rounded-xl font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-red-500 hover:text-white transition-all duration-500 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {status === "sending" ? "Transmitting..." : "Send Transmission"} 
                      <Send size={20} className={status === "sending" ? "animate-pulse" : ""} />
                    </button>
                  </MagneticButton>
                </form>
              )}
            </GlowCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
