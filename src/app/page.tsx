"use client";

import { useEffect, useState, useRef } from "react";
import { TOTAL_FRAMES, getFramePath } from "@/lib/frames";
import { ScrollyCanvas } from "@/components/ScrollyCanvas";
import { StoryOverlay } from "@/components/StoryOverlay";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";

export default function Home() {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [autoLoop, setAutoLoop] = useState(false);
  const [scrollFraction, setScrollFraction] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);

  // Preload frames
  useEffect(() => {
    let isMounted = true;
    const loadedImages: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    let count = 0;

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);

      const handleLoadOrError = () => {
        if (!isMounted) return;
        loadedImages[i] = img;
        count++;
        setLoadedCount(count);
        setImages([...loadedImages]);

        if (count >= 10 && isLoading) {
          setIsLoading(false);
        }
      };

      img.onload = handleLoadOrError;
      img.onerror = handleLoadOrError;
    }

    return () => {
      isMounted = false;
    };
  }, []);

  // Robust native scroll listener calculating exact scroll progress 0 to 1
  useEffect(() => {
    let animationFrameId: number;

    const handleScroll = () => {
      if (autoLoop) return;
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const totalScrollable = el.clientHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const currentScroll = -rect.top;
      const progress = Math.min(Math.max(currentScroll / totalScrollable, 0), 1);
      
      setScrollFraction(progress);

      const frameIndex = Math.floor(progress * (TOTAL_FRAMES - 1));
      setCurrentFrame(frameIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // initial sync

    if (autoLoop) {
      const updateAutoLoop = () => {
        setCurrentFrame((prev) => (prev + 0.5) % TOTAL_FRAMES);
        animationFrameId = requestAnimationFrame(updateAutoLoop);
      };
      animationFrameId = requestAnimationFrame(updateAutoLoop);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [autoLoop]);

  const progressPercentage = Math.min((loadedCount / TOTAL_FRAMES) * 100, 100);

  return (
    <main className="relative bg-[#050505] text-white min-h-screen">
      <Preloader progress={progressPercentage} isLoading={isLoading} />
      <Navbar />

      {/* Auto-loop / Scroll Scrub Toggle Badge */}
      <div className="fixed bottom-6 right-6 z-30 flex items-center gap-3 bg-[#050505]/70 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-xs font-mono text-white/80 shadow-2xl">
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D40000] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D40000]"></span>
        </span>
        <span>FRAME {Math.floor(currentFrame) + 1} / {TOTAL_FRAMES}</span>
        <button
          onClick={() => setAutoLoop(!autoLoop)}
          className="ml-2 px-3 py-1 bg-white/10 hover:bg-[#D40000] hover:text-white rounded-full transition-colors text-[10px] font-bold uppercase tracking-wider"
        >
          {autoLoop ? "Pause Loop" : "Auto 360° Loop"}
        </button>
      </div>

      {/* 450vh Scroll Container for 300 frames scrub */}
      <div ref={containerRef} className="relative h-[450vh] w-full">
        {/* Scroll Anchors placed inside scroll flow */}
        <div id="hero" className="absolute top-[0%]" />
        <div id="performance" className="absolute top-[28%]" />
        <div id="engineering" className="absolute top-[52%]" />
        <div id="heritage" className="absolute top-[75%]" />
        <div id="final-reveal" className="absolute top-[92%]" />

        {/* Fixed HTML5 Canvas Background */}
        <ScrollyCanvas images={images} currentFrame={currentFrame} />

        {/* Story Text Overlays */}
        <StoryOverlay scrollProgress={scrollFraction} />
      </div>

      {/* Subtle Footer */}
      <footer className="relative z-20 py-8 text-center text-xs text-white/30 border-t border-white/5 bg-[#050505]">
        <p>© {new Date().getFullYear()} Nissan Motor Co., Ltd. Crafted with precision for GT-R enthusiast experience.</p>
      </footer>
    </main>
  );
}
