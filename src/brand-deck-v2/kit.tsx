"use client";

import { useContext, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";
import { PausedContext, useStill } from "@/deck/motion";
import { C } from "@/components/verkenning/merk/tokens";
import { Wordmark } from "@/components/verkenning/merk/Wordmark";

export { C, Wordmark };
export { GLIDE, FOLLOW, SNAP } from "@/components/verkenning/merk/motion";

export const photos = {
  marketsBackground: "/media/v2/rug.jpg",
  posters: "/media/v2/figma-affiches.png",
  block: "/media/v2/micro-blok.jpg",
  beauty: "/media/v2/beauty.jpg",
  camera: "/media/v2/camera.jpg",
  reader: "/media/v2/reader.jpg",
  focus: "/media/v2/focus.jpg",
  friends: "/media/v2/friends.jpg",
  ice: "/media/v2/ice.jpg",
  pasta: "/media/v2/pasta.jpg",
  studio: "/media/v2/studio.jpg",
  portrait: "/media/v2/portrait.jpg",
  phone: "/media/v2/telefoon.jpg",
  mat: "/media/v2/mat.jpg",
  face: "/media/v2/gezicht-agency.jpg",
  screen: "/media/v2/halftone-winwin.jpg",
  book: "/media/v2/boek.jpg",
  winning: "/media/v2/winning-blok.jpg",
  pour: "/media/posters/04.jpg",
  film: "/media/posters/05.jpg",
  case: "/media/posters/02.jpg",
};
export type PhotoKey = keyof typeof photos;
export type Style = CSSProperties;
export const box = (left: number, top: number, width: number, height: number): Style =>
  ({ position: "absolute", left, top, width, height });
export const mid = (w: number, h: number) => box((1920 - w) / 2, (1080 - h) / 2, w, h);

type Build = (tl: gsap.core.Timeline, root: HTMLDivElement) => void;

/** One clock per scene. Seek before paint for overview, print and reduced motion.
 * All selectors are local, including when both sides of a page transition exist. */
export function useScene(build: Build, stillAt: number, loop = false) {
  const root = useRef<HTMLDivElement>(null);
  const scene = useRef({ build, stillAt, loop });
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const still = useStill();
  const paused = useContext(PausedContext);

  useLayoutEffect(() => {
    const node = root.current!;
    const settings = scene.current;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, repeat: settings.loop ? -1 : 0, defaults: { ease: "power3.out" } });
      settings.build(tl, node);
      timeline.current = tl;
      tl.time(still ? settings.stillAt : 0.001, false);
    }, node);
    return () => {
      timeline.current = null;
      ctx.revert();
    };
  }, [still]);

  useLayoutEffect(() => {
    timeline.current?.paused(still || paused);
  }, [paused, still]);
  return root;
}

export function Photo({ name, position, style, alt = "" }: { name: PhotoKey; position?: string; style?: Style; alt?: string }) {
  // The Figma export includes 304 px of empty pasteboard below the portrait.
  if (name === "phone") return (
    <div style={{ width: "100%", height: "100%", overflow: "hidden", ...style }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- see above */}
      <img src={photos.phone} alt={alt} draggable={false} style={{ display: "block", width: "100%", height: "123.5%", objectFit: "cover", objectPosition: "50% 0%" }} />
    </div>
  );
  // eslint-disable-next-line @next/next/no-img-element -- local, preloaded artwork on a fixed-size stage
  return <img alt={alt} draggable={false} src={photos[name]} style={{ width: "100%", height: "100%", display: "block", objectFit: "cover", objectPosition: position, ...style }} />;
}

export function Grain({ opacity }: { opacity?: number }) {
  return <div aria-hidden className="texture" style={{ opacity }} />;
}

/** A soft rectangular pool of light. Only the transforms of the coloured
 * layers move. The grain and the sharp outer crop stay anchored to the page. */
export function Light({ style }: { style?: Style }) {
  const root = useScene((tl) => {
    tl.fromTo(".light-core", { scaleX: 1, scaleY: 1 }, { scaleX: 1.37, scaleY: 1.5, duration: 3.6, ease: "sine.inOut", yoyo: true, repeat: 1 }, 0)
      .fromTo(".light-wave", { scale: .18, opacity: 0 }, { scale: 1.5, opacity: .94, duration: 3.4, ease: "power2.inOut" }, 0)
      .to(".light-wave", { scale: 2.2, opacity: 0, duration: 3.8, ease: "sine.inOut" }, 3.4);
  }, .5, true);
  return (
    <div ref={root} aria-hidden className="plane light" style={style}>
      <div className="light-core" />
      <div className="light-wave" />
      <Grain opacity={.55} />
    </div>
  );
}

/** Caps sit on a common optical baseline. Text stays live at −1% tracking.
 * For the poster blocks only, each line fills its prescribed rectangle. */
export function Type({ children, w, h, style, className }: { children: string; w: number; h: number; style?: Style; className?: string }) {
  return (
    <svg className={`ed-line ${className ?? ""}`} width={w} height={h} viewBox="0 0 2000 710" preserveAspectRatio="none" style={style} role="img" aria-label={children}>
      <text x="0" y="705" fontSize="1000" letterSpacing="-10" textLength="2000" lengthAdjust="spacingAndGlyphs" fill="currentColor">{children}</text>
    </svg>
  );
}

export function Label({ lines, w, h, style, className = "", pad = 12, gap = 4 }: {
  lines: string[]; w: number; h: number; style?: Style; className?: string; pad?: number; gap?: number;
}) {
  const lineH = (h - pad * 2 - gap * (lines.length - 1)) / lines.length;
  return (
    <div className={`violet ${className}`} style={{ position: "relative", overflow: "hidden", width: w, height: h, padding: pad, ...style }}>
      {lines.map((word, i) => <div key={i} style={{ overflow: "hidden", marginBottom: gap }}>
        <Type w={w - pad * 2} h={lineH}>{word}</Type>
      </div>)}
    </div>
  );
}

export function Note({ children, style }: { children: ReactNode; style?: Style }) {
  return <div className="caption" style={{ position: "absolute", left: 72, bottom: 60, ...style }}>{children}</div>;
}

export function Sign({ width = 145, style }: { width?: number; style?: Style }) {
  return <Wordmark style={{ position: "absolute", right: 72, bottom: 60, width, ...style }} />;
}
