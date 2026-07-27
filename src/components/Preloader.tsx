"use client";

import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  progress: number;
  isLoading: boolean;
}

export function Preloader({ progress, isLoading }: PreloaderProps) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-white"
        >
          {/* Subtle Ambient Radial Backlight */}
          <div className="absolute w-[500px] h-[500px] bg-[#D40000]/10 rounded-full blur-[140px] pointer-events-none" />

          {/* Minimal GT-R Brand Badge */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative flex flex-col items-center gap-6"
          >
            <div className="flex items-center gap-3">
              <span className="text-4xl font-extrabold tracking-tighter text-white">
                GT<span className="text-[#D40000]">-</span>R
              </span>
              <span className="text-xs uppercase tracking-[0.3em] text-white/40 border-l border-white/20 pl-3 py-1">
                NISSAN
              </span>
            </div>

            {/* Progress Bar Container */}
            <div className="w-64 h-[2px] bg-white/10 rounded-full overflow-hidden relative mt-4">
              <motion.div
                className="h-full bg-gradient-to-r from-[#D40000] to-[#FF3B30]"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.1 }}
              />
            </div>

            {/* Percentage Indicator */}
            <div className="flex items-center justify-between w-64 text-xs tracking-widest font-mono text-white/50">
              <span>PRELOADING EXPERIENCE</span>
              <span className="text-white font-semibold">{Math.round(progress)}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
