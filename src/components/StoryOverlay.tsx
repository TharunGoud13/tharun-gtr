"use client";

import { motion, useTransform, MotionValue } from "framer-motion";

interface StoryOverlayProps {
  scrollProgress: MotionValue<number> | number;
}

export function StoryOverlay({ scrollProgress }: StoryOverlayProps) {
  const isMotionValue = typeof scrollProgress !== "number" && "get" in scrollProgress;
  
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
      {/* Hero Section - Minimalist Top Header Alignment to keep car image unobstructed */}
      <motion.div
        style={{ opacity: heroOpacityVal }}
        className="absolute inset-0 w-full h-full flex flex-col items-center justify-start pt-24 pb-8 text-center px-6"
      >
        <div className="max-w-4xl mx-auto flex flex-col items-center pointer-events-auto bg-[#050505]/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-2xl">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.4em] text-[#D40000] font-extrabold mb-2 bg-[#D40000]/10 px-4 py-1.5 rounded-full border border-[#D40000]/30">
            The Godfather of JDM Performance
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter text-white uppercase drop-shadow-2xl mb-2">
            SKYLINE GT<span className="text-[#D40000]">-</span>R
          </h1>
          <p className="text-sm sm:text-lg font-semibold text-white/90 tracking-widest uppercase mb-1">
            R34 V-SPEC II NÜR
          </p>
          <p className="text-[11px] sm:text-xs text-white/60 max-w-md font-sans tracking-wide">
            Powered by RB26DETT twin-turbo inline-six engine & ATTESA E-TS Pro AWD.
          </p>
        </div>
      </motion.div>

      {/* Performance Section - Floating Left Sidebar Card */}
      <motion.div
        style={{ opacity: perfOpacityVal }}
        className="absolute inset-0 w-full h-full flex flex-col items-start justify-end pb-16 px-6 sm:px-12 md:px-16"
      >
        <div className="max-w-md bg-[#050505]/85 backdrop-blur-2xl p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl pointer-events-auto">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF3B30] mb-1 block font-bold">
            01 / POWERHOUSE
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2 uppercase">
            RB26DETT Twin-Turbo
          </h2>
          <p className="text-xs text-white/70 font-sans leading-relaxed mb-4">
            Hand-built 2.6L inline-6 with twin parallel Garrett turbochargers, DOHC 24 valves, and individual throttle bodies.
          </p>
          <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
            <div>
              <div className="text-lg font-bold text-white">327 HP</div>
              <div className="text-[9px] text-white/40 uppercase tracking-wider font-sans">Tested Power</div>
            </div>
            <div>
              <div className="text-lg font-bold text-white">392 Nm</div>
              <div className="text-[9px] text-white/40 uppercase tracking-wider font-sans">Torque Output</div>
            </div>
            <div>
              <div className="text-lg font-bold text-white">6-SPEED</div>
              <div className="text-[9px] text-white/40 uppercase tracking-wider font-sans">Getrag Manual</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Engineering Section - Floating Right Sidebar Card */}
      <motion.div
        style={{ opacity: engOpacityVal }}
        className="absolute inset-0 w-full h-full flex flex-col items-end justify-end pb-16 px-6 sm:px-12 md:px-16"
      >
        <div className="max-w-md bg-[#050505]/85 backdrop-blur-2xl p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl text-right pointer-events-auto">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF3B30] mb-1 block font-bold">
            02 / DRIVETRAIN & TECH
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2 uppercase">
            ATTESA E-TS PRO
          </h2>
          <p className="text-xs text-white/70 font-sans leading-relaxed mb-4">
            Electro-hydraulic all-wheel drive with Active Rear LSD monitoring wheel slip 1,000x/sec paired with Super HICAS 4-wheel steering.
          </p>
          <div className="flex justify-end gap-6 border-t border-white/10 pt-3">
            <div>
              <div className="text-lg font-bold text-white">0.34 Cd</div>
              <div className="text-[9px] text-white/40 uppercase tracking-wider font-sans">Aero Coefficient</div>
            </div>
            <div>
              <div className="text-lg font-bold text-white">5.8&quot; MFD</div>
              <div className="text-[9px] text-white/40 uppercase tracking-wider font-sans">Multi-Display</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Heritage Section - Floating Bottom-Center Pill */}
      <motion.div
        style={{ opacity: herOpacityVal }}
        className="absolute inset-0 w-full h-full flex flex-col items-center justify-end pb-16 px-6 text-center"
      >
        <div className="max-w-xl bg-[#050505]/85 backdrop-blur-2xl p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl pointer-events-auto">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#D40000] mb-1 block font-bold">
            03 / NÜRBURGRING LEGACY
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2 uppercase">
            Tested at the Green Hell
          </h2>
          <p className="text-xs text-white/70 font-sans leading-relaxed max-w-lg mx-auto mb-4">
            Engineered on the Nürburgring Nordschleife, recording a famous 7:52 lap time with an N1 race-spec engine block.
          </p>
          <div className="inline-flex items-center gap-4 bg-white/5 border border-white/10 px-5 py-2 rounded-full text-[11px] font-mono text-white/80">
            <span>LAP TIME: <strong className="text-[#FF3B30]">7:52.00</strong></span>
            <span className="border-l border-white/20 pl-4">CIRCUIT: <strong>NORDSCHLEIFE</strong></span>
          </div>
        </div>
      </motion.div>

      {/* Final Reveal Section - Sleek Bottom Banner Card */}
      <motion.div
        style={{ opacity: finalOpacityVal }}
        className="absolute inset-0 w-full h-full flex flex-col items-center justify-end pb-12 text-center px-6"
      >
        <div className="max-w-2xl mx-auto flex flex-col items-center pointer-events-auto bg-[#050505]/85 backdrop-blur-2xl p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#D40000] mb-1 block font-bold">
            THE ULTIMATE GODZILLA
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white uppercase mb-1">
            Pure Driving Experience
          </h2>
          <p className="text-sm sm:text-base font-bold text-[#D40000] tracking-widest uppercase mb-4">
            NISSAN SKYLINE GT-R (R34)
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest text-white bg-gradient-to-r from-[#D40000] to-[#FF3B30] hover:scale-105 transition-transform duration-300 shadow-xl shadow-[#D40000]/40 border border-[#D40000]">
              Discover Skyline GT-R
            </button>
            <button className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest text-white/80 border border-white/20 hover:border-white hover:text-white backdrop-blur-md transition-all duration-300">
              View Specifications
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
