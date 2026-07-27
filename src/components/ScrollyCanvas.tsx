"use client";

import { useEffect, useRef } from "react";
import { TOTAL_FRAMES } from "@/lib/frames";

interface ScrollyCanvasProps {
  images: HTMLImageElement[];
  currentFrame: number;
}

export function ScrollyCanvas({ images, currentFrame }: ScrollyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const drawFrame = (frameNum: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const normalizedFrame = ((Math.floor(frameNum) % TOTAL_FRAMES) + TOTAL_FRAMES) % TOTAL_FRAMES;
    
    // Find exact image or fallback to nearest available loaded frame
    let img = images[normalizedFrame];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = ((normalizedFrame - offset) + TOTAL_FRAMES) % TOTAL_FRAMES;
        if (images[prev] && images[prev].complete && images[prev].naturalWidth !== 0) {
          img = images[prev];
          break;
        }
        const next = (normalizedFrame + offset) % TOTAL_FRAMES;
        if (images[next] && images[next].complete && images[next].naturalWidth !== 0) {
          img = images[next];
          break;
        }
      }
    }

    if (img && img.complete && img.naturalWidth !== 0) {
      const dpr = window.devicePixelRatio || 1;
      const displayWidth = window.innerWidth;
      const displayHeight = window.innerHeight;

      if (canvas.width !== displayWidth * dpr || canvas.height !== displayHeight * dpr) {
        canvas.width = displayWidth * dpr;
        canvas.height = displayHeight * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, displayWidth, displayHeight);

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const screenRatio = displayWidth / displayHeight;

      let renderWidth = displayWidth;
      let renderHeight = displayHeight;

      if (screenRatio > imgRatio) {
        renderWidth = displayWidth;
        renderHeight = displayWidth / imgRatio;
      } else {
        renderHeight = displayHeight;
        renderWidth = displayHeight * imgRatio;
      }

      const offsetX = (displayWidth - renderWidth) / 2;
      const offsetY = (displayHeight - renderHeight) / 2;

      ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
      ctx.restore();
    }
  };

  useEffect(() => {
    drawFrame(currentFrame);
  }, [images, currentFrame]);

  useEffect(() => {
    const handleResize = () => drawFrame(currentFrame);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, currentFrame]);

  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-none overflow-hidden bg-[#050505]">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
      />
    </div>
  );
}
