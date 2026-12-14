"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Draws a card's artwork at its own design size and scales it to fit the box
 * it is given, so every card is laid out in plain pixels of its design.
 */
export function Stage({ w, h, children, className }: { w: number; h: number; children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => {
      // The room inside the padding.
      const cs = getComputedStyle(el);
      const iw = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const ih = el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      setScale(Math.min(iw / w, ih / h));
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, [w, h]);
  return (
    <div ref={box} className={`relative flex items-center justify-center overflow-hidden ${className ?? ""}`}>
      <div style={{ width: w, height: h, flex: "none", transform: `scale(${scale})`, visibility: scale ? "visible" : "hidden" }}>{children}</div>
    </div>
  );
}
