"use me";
export const TOTAL_FRAMES = 300;

export function getFramePath(index: number): string {
  const frameNum = String(index + 1).padStart(3, "0");
  return `/frames/ezgif-frame-${frameNum}.jpg`;
}
