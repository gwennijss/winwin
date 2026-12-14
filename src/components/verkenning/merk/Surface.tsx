"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { attachSurface, type SurfaceOptions } from "./renderer";

/**
 * A surface of Win Win light: violet shades coming in from the middle, with
 * grain. It fills its box; size and place it with `className` or `style`.
 */
export function Surface({
  className,
  style,
  colors,
  period,
  overlap,
  grain,
  phase,
}: SurfaceOptions & { className?: string; style?: CSSProperties }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  // The light is set up once; its settings are read when the surface appears.
  const options = useRef<SurfaceOptions>({ colors, period, overlap, grain, phase });
  useEffect(() => {
    if (!canvas.current) return;
    return attachSurface(canvas.current, options.current);
  }, []);
  return <canvas ref={canvas} className={className} style={{ display: "block", ...style }} aria-hidden />;
}
