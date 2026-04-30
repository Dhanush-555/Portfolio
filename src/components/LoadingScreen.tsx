"use client";

import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  progress: number;
  isLoading: boolean;
}

export function LoadingScreen({ progress, isLoading }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 1, ease: [0.43, 0.13, 0.23, 0.96] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
        >
          {/* Subtle Ambient Background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[150px]" />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            {/* Spinning Ring */}
            <div className="relative w-32 h-32 mb-10">
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="60"
                  stroke="currentColor"
                  strokeWidth="1"
                  fill="transparent"
                  className="text-white/5"
                />
                <motion.circle
                  cx="64"
                  cy="64"
                  r="60"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="transparent"
                  strokeDasharray={377}
                  initial={{ strokeDashoffset: 377 }}
                  animate={{ strokeDashoffset: 377 - (377 * progress) / 100 }}
                  className="text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-xl font-mono font-black text-white">
                {Math.round(progress)}%
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h2 className="text-2xl font-black font-heading tracking-[0.5em] text-white mb-3 uppercase">
                Secure <span className="text-red-500">Boot</span>
              </h2>
              <div className="space-y-1 h-4 overflow-hidden">
                <motion.p 
                  animate={{ y: progress > 90 ? -60 : progress > 60 ? -40 : progress > 30 ? -20 : 0 }}
                  className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.3em]"
                >
                  Authenticating Uplink...
                  <br />
                  Verifying Infrastructure Assets...
                  <br />
                  Decrypting 4K Sequence...
                  <br />
                  System Online. Ready for Deployment.
                </motion.p>
              </div>
            </motion.div>
          </div>

          {/* Bottom Progress Indicator */}
          <div className="absolute bottom-12 left-12 right-12 md:left-24 md:right-24 h-px bg-white/5">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: progress / 100 }}
              style={{ originX: 0 }}
              className="w-full h-full bg-gradient-to-r from-red-500 to-amber-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
