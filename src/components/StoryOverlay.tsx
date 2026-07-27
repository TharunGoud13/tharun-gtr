"use client";

import { motion, useTransform, MotionValue } from "framer-motion";

interface StoryOverlayProps {
  scrollProgress: MotionValue<number> | number;
}

export function StoryOverlay({ scrollProgress }: StoryOverlayProps) {
  // Extract number if primitive number passed, or use useTransform if MotionValue
  const isMotionValue = typeof scrollProgress !== "number" && "get" in scrollProgress;
  
  // Custom helper for pure numeric progress mapping when scrollProgress is a raw number
  const calcStep = (progress: number, input: number[], output: number[]) => {
    if (progress <= input[0]) return output[0];
    if (progress >= input[input.length - 1]) return output[output.length - 1];

    for (let i = 0; i < input.length - 1; i++) {
      if (progress >= input[i] && progress <= input[i + 1]) {
        const t = (progress - input[i]) / (input[i + 1] - input[i]);
        return output[i] + t * (output[i + 1] - output[i]);
      }
    }
    return output[0];
  };

  const rawProgress = typeof scrollProgress === "number" ? scrollProgress : 0;

  // Discrete non-overlapping ranges
  // 1. Hero: 0% to 15%
  const heroOpacityVal = isMotionValue 
    ? useTransform(scrollProgress as MotionValue<number>, [0.00, 0.02, 0.12, 0.15], [1, 1, 0, 0])
    : calcStep(rawProgress, [0.00, 0.02, 0.12, 0.15], [1, 1, 0, 0]);

  // 2. Performance: 20% to 35%
  const perfOpacityVal = isMotionValue 
    ? useTransform(scrollProgress as MotionValue<number>, [0.18, 0.22, 0.32, 0.35], [0, 1, 1, 0])
    : calcStep(rawProgress, [0.18, 0.22, 0.32, 0.35], [0, 1, 1, 0]);

  // 3. Engineering: 40% to 55%
  const engOpacityVal = isMotionValue 
    ? useTransform(scrollProgress as MotionValue<number>, [0.38, 0.42, 0.52, 0.55], [0, 1, 1, 0])
    : calcStep(rawProgress, [0.38, 0.42, 0.52, 0.55], [0, 1, 1, 0]);

  // 4. Heritage: 60% to 75%
  const herOpacityVal = isMotionValue 
    ? useTransform(scrollProgress as MotionValue<number>, [0.58, 0.62, 0.72, 0.75], [0, 1, 1, 0])
    : calcStep(rawProgress, [0.58, 0.62, 0.72, 0.75], [0, 1, 1, 0]);

  // 5. Final Reveal: 80% to 100%
  const finalOpacityVal = isMotionValue 
    ? useTransform(scrollProgress as MotionValue<number>, [0.78, 0.83, 0.98, 1.00], [0, 1, 1, 1])
    : calcStep(rawProgress, [0.78, 0.83, 0.98, 1.00], [0, 1, 1, 1]);

  return (
    <div className="fixed inset-0 z-10 pointer-events-none font-gtr">
      {/* Hero Section */}
      <motion.div
        style={{ opacity: heroOpacityVal }}
        className="absolute inset-0 w-full h-full flex flex-col items-center justify-center text-center px-6"
      >
        <div className="max-w-4xl mx-auto flex flex-col items-center pointer-events-auto">
          <span className="text-xs uppercase tracking-[0.4em] text-[#D40000] font-extrabold mb-4 bg-[#D40000]/10 px-5 py-2 rounded-full border border-[#D40000]/30 backdrop-blur-md">
            The Godfather of JDM Performance
          </span>
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter text-white uppercase drop-shadow-2xl mb-4">
            SKYLINE GT<span className="text-[#D40000]">-</span>R
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl font-semibold text-white/90 tracking-widest uppercase mb-3">
            R34 V-SPEC II NÜR
          </p>
          <p className="text-xs sm:text-sm text-white/60 max-w-lg font-sans tracking-wide">
            Powered by the legendary twin-turbocharged RB26DETT inline-six engine and ATTESA E-TS Pro AWD.
          </p>

          <div className="mt-10 flex items-center gap-2 text-white/40 text-xs tracking-widest uppercase animate-bounce">
            <span>Scroll to scrub frames</span>
            <svg
              className="w-4 h-4 text-[#D40000]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </motion.div>

      {/* Performance Section */}
      <motion.div
        style={{ opacity: perfOpacityVal }}
        className="absolute inset-0 w-full h-full flex flex-col items-start justify-center px-6 sm:px-12 md:px-24"
      >
        <div className="max-w-xl bg-[#050505]/80 backdrop-blur-2xl p-8 md:p-10 rounded-2xl border border-white/10 shadow-2xl pointer-events-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-[#FF3B30] mb-2 block font-bold">
            01 / POWERHOUSE
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4 uppercase">
            RB26DETT Twin-Turbo
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-white/70 font-sans leading-relaxed mb-6">
            Hand-built 2.6L inline-6 with twin parallel Garrett turbochargers, DOHC 24 valves, and individual throttle bodies. Designed for competition dominance.
          </p>
          <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
            <div>
              <div className="text-xl sm:text-2xl font-bold text-white">327 HP</div>
              <div className="text-[10px] text-white/40 uppercase tracking-wider font-sans">Tested Power</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-white">392 Nm</div>
              <div className="text-[10px] text-white/40 uppercase tracking-wider font-sans">Torque Output</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-white">6-SPEED</div>
              <div className="text-[10px] text-white/40 uppercase tracking-wider font-sans">Getrag Manual</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Engineering Section */}
      <motion.div
        style={{ opacity: engOpacityVal }}
        className="absolute inset-0 w-full h-full flex flex-col items-end justify-center px-6 sm:px-12 md:px-24"
      >
        <div className="max-w-xl bg-[#050505]/80 backdrop-blur-2xl p-8 md:p-10 rounded-2xl border border-white/10 shadow-2xl text-right pointer-events-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-[#FF3B30] mb-2 block font-bold">
            02 / DRIVETRAIN & TECH
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4 uppercase">
            ATTESA E-TS PRO & SUPER HICAS
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-white/70 font-sans leading-relaxed mb-6">
            Electro-hydraulic all-wheel drive with Active Rear Limited Slip Differential monitors wheel slip 1,000 times per second paired with Super HICAS 4-wheel steering.
          </p>
          <div className="flex justify-end gap-6 border-t border-white/10 pt-4">
            <div>
              <div className="text-xl sm:text-2xl font-bold text-white">0.34 Cd</div>
              <div className="text-[10px] text-white/40 uppercase tracking-wider font-sans">Aero Coefficient</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-white">5.8&quot; MFD</div>
              <div className="text-[10px] text-white/40 uppercase tracking-wider font-sans">Multi-Function Display</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Heritage Section */}
      <motion.div
        style={{ opacity: herOpacityVal }}
        className="absolute inset-0 w-full h-full flex flex-col items-center justify-center px-6 text-center"
      >
        <div className="max-w-3xl bg-[#050505]/80 backdrop-blur-2xl p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl pointer-events-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-[#D40000] mb-3 block font-bold">
            03 / NÜRBURGRING LEGACY
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4 uppercase">
            Tested at the Green Hell
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-white/70 font-sans leading-relaxed max-w-2xl mx-auto mb-6">
            Engineered on the Nürburgring Nordschleife, recording a famous 7:52 lap time. The V-Spec II Nür pays tribute with an N1 race-spec engine block.
          </p>
          <div className="inline-flex items-center gap-4 bg-white/5 border border-white/10 px-6 py-3 rounded-full text-xs font-mono text-white/80">
            <span>LAP TIME: <strong className="text-[#FF3B30]">7:52.00</strong></span>
            <span className="border-l border-white/20 pl-4">CIRCUIT: <strong>NORDSCHLEIFE</strong></span>
          </div>
        </div>
      </motion.div>

      {/* Final Reveal Section */}
      <motion.div
        style={{ opacity: finalOpacityVal }}
        className="absolute inset-0 w-full h-full flex flex-col items-center justify-center text-center px-6"
      >
        <div className="max-w-4xl mx-auto flex flex-col items-center pointer-events-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-[#D40000] mb-3 block font-bold">
            THE ULTIMATE GODZILLA
          </span>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white uppercase mb-3">
            Pure Driving Experience
          </h2>
          <p className="text-lg sm:text-2xl font-bold text-[#D40000] tracking-widest uppercase mb-8">
            NISSAN SKYLINE GT-R (R34)
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button className="px-8 py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest text-white bg-gradient-to-r from-[#D40000] to-[#FF3B30] hover:scale-105 transition-transform duration-300 shadow-xl shadow-[#D40000]/40 border border-[#D40000]">
              Discover Skyline GT-R
            </button>
            <button className="px-8 py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest text-white/80 border border-white/20 hover:border-white hover:text-white backdrop-blur-md transition-all duration-300">
              View Specifications
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
