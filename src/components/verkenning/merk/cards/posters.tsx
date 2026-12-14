"use client";

import { useRef } from "react";
import gsap from "gsap";
import { Surface } from "../Surface";
import { Mark, Wordmark } from "../Wordmark";
import { FOLLOW, GLIDE, SNAP, useLoop } from "../motion";
import { C, MONO, SANS } from "../tokens";
import type { CardDef } from "../types";

/**
 * Posters, after Light Rails: a pair, a promo, a report cover, a cut poster
 * and a triptych. Where Light Rails has its fan of light, Win Win has the
 * block: violet light in a rectangle that takes the formats of the logo.
 */

/** Title lines, each rising out of its own mask. */
function Lines({ lines, attr = "data-line" }: { lines: string[]; attr?: string }) {
  return (
    <>
      {lines.map((line) => (
        <div key={line} className="overflow-hidden" style={{ paddingBottom: "0.08em" }}>
          <div {...{ [attr]: "" }}>{line}</div>
        </div>
      ))}
    </>
  );
}

/** Two posters: a white and a black one, each with light that grows into a format of its own. */
function PosterPair() {
  const root = useRef<HTMLDivElement>(null);
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const t = gsap.timeline({ repeat: -1 });
    t.fromTo(q("[data-line]"), { yPercent: 110 }, { yPercent: 0, duration: 0.75, ease: SNAP, stagger: 0.08 })
      .fromTo(q("[data-url]"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: FOLLOW, stagger: 0.1 }, "-=0.4")
      // The light grows from 3:2 into a format: 1:1 on the left, 4:5 on the right.
      .to(q("[data-light='a']"), { height: 360, duration: 0.8, ease: SNAP }, 1.6)
      .fromTo(q("[data-format='a']"), { yPercent: 0 }, { yPercent: -50, duration: 0.6, ease: SNAP }, 1.6)
      .to(q("[data-light='b']"), { height: 450, duration: 0.8, ease: SNAP }, 1.8)
      .fromTo(q("[data-format='b']"), { yPercent: 0 }, { yPercent: -50, duration: 0.6, ease: SNAP }, 1.8)
      .to(q("[data-light]"), { height: 240, duration: 0.8, ease: SNAP, stagger: 0.2 }, 5.4)
      .to(q("[data-format]"), { yPercent: 0, duration: 0.6, ease: SNAP, stagger: 0.2 }, 5.4)
      .to(q("[data-line]"), { yPercent: 110, duration: 0.45, ease: "power2.in", stagger: 0.04 }, 7.6)
      .to(q("[data-url]"), { opacity: 0, duration: 0.3 }, 7.6)
      .to({}, { duration: 0.5 });
    return t;
  });
  const posters = [
    { id: "a", x: 230, ground: C.white, ink: C.ink, lines: ["Twaalf", "creators"], formats: ["3:2", "1:1"] },
    { id: "b", x: 610, ground: C.ink, ink: C.paper, lines: ["Eén", "proefrit."], formats: ["3:2", "4:5"] },
  ];
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: C.mist }}>
      {posters.map((p) => (
        <div key={p.id} className="absolute" style={{ left: p.x, top: 140, width: 360, height: 600 }}>
          <div className="absolute inset-0" style={{ background: p.ground }}>
            <div className="absolute" style={{ left: 26, top: 24, fontFamily: SANS, fontSize: 34, lineHeight: 1.04, letterSpacing: "-0.02em", color: p.ink }}>
              <Lines lines={p.lines} />
            </div>
            <div data-url className="absolute" style={{ left: 26, top: 116, fontFamily: MONO, fontSize: 11, letterSpacing: "0.08em", color: p.ink, opacity: 0.7 }}>
              WINWIN.NL
            </div>
          </div>
          <div data-light={p.id} className="absolute bottom-0 left-0 w-full overflow-hidden" style={{ height: 240 }}>
            <Surface className="h-full w-full" phase={p.id === "a" ? 0 : 1.3} />
          </div>
          {/* The format the light is in, under the poster. */}
          <div className="absolute overflow-hidden" style={{ left: 0, top: 616, height: 16, fontFamily: MONO, fontSize: 12, letterSpacing: "0.1em", color: C.mute }}>
            <div data-format={p.id}>
              {p.formats.map((f) => (
                <div key={f} style={{ height: 16 }}>
                  {f}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

const BRIEF = ["MERK: BYD", "FORMAAT: 9:16", "CREATORS: 12", "DOEL: PROEFRIT", "LIVE: JA"];

/** A promo in bands: an image of light with a brief typed onto it, and the pitch beside it. */
function Promo() {
  const root = useRef<HTMLDivElement>(null);
  const lines = useRef<(HTMLDivElement | null)[]>([]);
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const t = gsap.timeline({ repeat: -1 });
    t.fromTo(q("[data-image]"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.1, ease: GLIDE })
      .fromTo(q("[data-brief]"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: SNAP }, "-=0.35")
      .fromTo(q("[data-line]"), { yPercent: 110 }, { yPercent: 0, duration: 0.75, ease: SNAP, stagger: 0.08 }, "-=0.6")
      .fromTo(q("[data-rise]"), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: FOLLOW, stagger: 0.1 }, "-=0.4");
    // The brief is typed in, line by line.
    BRIEF.forEach((line, i) => {
      const typed = { n: 0 };
      t.fromTo(
        typed,
        { n: 0 },
        {
          n: line.length,
          duration: line.length * 0.03,
          ease: "none",
          onUpdate: () => {
            const target = lines.current[i];
            if (target) target.textContent = line.slice(0, Math.round(typed.n));
          },
        },
        i === 0 ? "-=0.2" : "+=0.08",
      );
    });
    t.fromTo(q("[data-live]"), { opacity: 0 }, { opacity: 1, duration: 0.25, repeat: 5, yoyo: true, ease: "steps(1)" }, "+=0.1")
      .to({}, { duration: 2.6 })
      .to(q("[data-brief], [data-rise]"), { opacity: 0, duration: 0.4 })
      .to(q("[data-line]"), { yPercent: 110, duration: 0.45, ease: "power2.in", stagger: 0.04 }, "<")
      .to(q("[data-image]"), { clipPath: "inset(0 0 0 100%)", duration: 0.9, ease: GLIDE }, "-=0.2")
      .call(() => lines.current.forEach((l) => l && (l.textContent = "")));
    return t;
  });
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: C.haze }}>
      <div className="absolute inset-x-0" style={{ top: 230, height: 540, background: C.white }} />
      <div data-image className="absolute" style={{ left: 40, top: 250, width: 640, height: 500 }}>
        <Surface className="h-full w-full" phase={0.7} />
      </div>
      <div data-brief className="absolute" style={{ left: 96, top: 420, width: 470, background: C.white, padding: "16px 22px 22px" }}>
        <div className="flex items-center gap-3" style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.12em", color: C.ink, paddingBottom: 12, borderBottom: `1px solid ${C.mist}` }}>
          <Mark size={10} />
          WIN WIN · BRIEF
          <span data-live className="ml-auto" style={{ width: 8, height: 8, background: C.violet }} />
        </div>
        <div style={{ paddingTop: 14, fontFamily: MONO, fontSize: 15, lineHeight: 1.75, letterSpacing: "0.06em", color: C.ink }}>
          {BRIEF.map((line, i) => (
            <div
              key={line}
              style={{ height: "1.75em" }}
              ref={(node) => {
                lines.current[i] = node;
              }}
            />
          ))}
        </div>
      </div>
      <div className="absolute" style={{ left: 760, top: 290, fontFamily: SANS, fontWeight: 300, fontSize: 64, lineHeight: 1.04, letterSpacing: "-0.035em", color: C.ink }}>
        <Lines lines={["Bouw een campagne", "die zichzelf deelt"]} />
      </div>
      <div data-rise className="absolute" style={{ left: 760, top: 590, width: 560, fontFamily: SANS, fontSize: 20, lineHeight: 1.45, color: C.mute }}>
        Geef ons een merk en een doel. Wij vinden de makers, kiezen het formaat en laten het werk zelf rondgaan.
      </div>
      <div data-rise className="absolute flex items-center" style={{ left: 760, top: 682, height: 48, padding: "0 22px", background: C.ink, color: C.paper, fontFamily: SANS, fontSize: 18 }}>
        Start →
      </div>
    </div>
  );
}

/** A report cover: a white card whose image of light goes from square to 4:5 and back. */
function Report() {
  const root = useRef<HTMLDivElement>(null);
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const t = gsap.timeline({ repeat: -1 });
    t.fromTo(q("[data-card]"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: GLIDE })
      .fromTo(q("[data-line]"), { yPercent: 110 }, { yPercent: 0, duration: 0.75, ease: SNAP, stagger: 0.08 }, "-=0.3")
      .fromTo(q("[data-rise]"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: FOLLOW }, "-=0.5")
      // Square to 4:5: the card grows with its image.
      .to(q("[data-image]"), { height: 490, duration: 0.85, ease: SNAP }, 2.4)
      .to(q("[data-image]"), { height: 392, duration: 0.85, ease: SNAP }, 5.6)
      .to(q("[data-line]"), { yPercent: 110, duration: 0.45, ease: "power2.in", stagger: 0.04 }, 7.8)
      .to(q("[data-card]"), { y: -30, opacity: 0, duration: 0.6, ease: "power2.in" }, 8.0)
      .to({}, { duration: 0.5 });
    return t;
  });
  return (
    <div ref={root} className="flex h-full w-full items-center justify-center" style={{ background: C.mist }}>
      <div data-card style={{ width: 440, background: C.white, padding: 24 }}>
        <Wordmark color={C.ink} block style={{ height: 18, display: "block" }} />
        <div data-image className="overflow-hidden" style={{ marginTop: 22, height: 392 }}>
          <Surface className="h-full w-full" phase={2.2} />
        </div>
        <div data-rise style={{ marginTop: 22, fontFamily: MONO, fontSize: 11, letterSpacing: "0.1em", color: C.mute }}>
          CREATOR RAPPORT 2026
        </div>
        <div style={{ marginTop: 10, fontFamily: SANS, fontSize: 34, lineHeight: 1.06, letterSpacing: "-0.025em", color: C.ink }}>
          <Lines lines={["Wat werkt er op", "social in 2026"]} />
        </div>
      </div>
    </div>
  );
}

/** The panel's outline: a rectangle with a block cut out of its top-left corner. */
function cutPath(w: number, h: number, cw: number, ch: number) {
  return `M${cw} 0H${w}V${h}H0V${ch}H${cw}Z`;
}

/** A poster of light under a black panel with the block cut out of its corner, going through the formats. */
function CutPoster() {
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<SVGPathElement>(null);
  const edge = useRef<SVGPathElement>(null);
  const W = 448;
  const H = 764;
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const cut = { w: 0, h: 0 };
    const draw = () => {
      const d = cutPath(W, H, cut.w, cut.h);
      panel.current?.setAttribute("d", d);
      edge.current?.setAttribute("d", d);
    };
    draw();
    const formats = [
      { w: 170, h: 170 },
      { w: 136, h: 236 },
      { w: 226, h: 128 },
      { w: 160, h: 200 },
    ];
    const t = gsap.timeline({ repeat: -1, onUpdate: draw });
    t.fromTo(q("[data-line]"), { yPercent: 110 }, { yPercent: 0, duration: 0.75, ease: SNAP, stagger: 0.09 }, 0.3)
      .fromTo(q("[data-rise]"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: FOLLOW, stagger: 0.1 }, 0.6);
    formats.forEach((f, i) => t.to(cut, { ...f, duration: 0.75, ease: SNAP }, 0.9 + i * 1.7));
    t.to(cut, { w: 0, h: 0, duration: 0.7, ease: SNAP }, 7.9)
      .to(q("[data-line]"), { yPercent: 110, duration: 0.45, ease: "power2.in", stagger: 0.04 }, 8.0)
      .to(q("[data-rise]"), { opacity: 0, duration: 0.3 }, 8.0)
      .to({}, { duration: 0.6 });
    return t;
  });
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: C.ink }}>
      <div className="absolute" style={{ left: 360, top: 40, width: 480, height: 820 }}>
        <Surface className="h-full w-full" phase={0.4} />
      </div>
      <div className="absolute" style={{ left: 376, top: 80, width: W, height: H }}>
        <svg className="absolute inset-0 overflow-visible" width={W} height={H} aria-hidden>
          <path ref={panel} d={cutPath(W, H, 0, 0)} fill={C.night} />
          <path ref={edge} d={cutPath(W, H, 0, 0)} fill="none" stroke={C.lilac} strokeWidth={1.5} />
        </svg>
        <div data-rise className="absolute" style={{ right: 26, top: 24, textAlign: "right", fontFamily: SANS, fontSize: 19, lineHeight: 1.25, color: C.paper }}>
          Vierkant, staand,
          <br />
          liggend, 4:5.
        </div>
        <div className="absolute" style={{ left: 26, bottom: 74, fontFamily: SANS, fontWeight: 600, fontSize: 66, lineHeight: 0.98, letterSpacing: "-0.035em", color: C.paper }}>
          <Lines lines={["Eén blok.", "Elk formaat."]} />
        </div>
        <div data-rise className="absolute" style={{ right: 26, bottom: 26 }}>
          <Wordmark color={C.paper} style={{ height: 16, display: "block" }} />
        </div>
      </div>
    </div>
  );
}

const TRIO = [
  { title: "Gezien.", text: "Het werk komt waar mensen al kijken.", top: false },
  { title: "Gekocht.", text: "Van een post naar een proefrit, in één swipe.", top: true },
  { title: "Gedeeld.", text: "Werk dat zichzelf verder stuurt.", top: false },
];

/** One poster of the triptych: light and a white panel with the word, in a black frame. */
function TrioPoster({ title, text, top }: { title: string; text: string; top: boolean }) {
  const words = (
    <div className="relative" style={{ height: 190, background: C.white, padding: "22px 22px 0" }}>
      <div style={{ fontFamily: SANS, fontSize: 30, lineHeight: 1.05, letterSpacing: "-0.02em", color: C.ink }}>
        <Lines lines={[title]} />
      </div>
      <div data-rise style={{ marginTop: 10, fontFamily: SANS, fontSize: 14, lineHeight: 1.4, color: C.mute, width: 220 }}>
        {text}
      </div>
      <div data-rise className="absolute inset-x-0 flex items-center justify-between" style={{ bottom: 16, padding: "0 22px", fontFamily: MONO, fontSize: 10, letterSpacing: "0.1em", color: C.ink }}>
        <span className="flex items-center gap-2">
          <Mark size={8} />
          WIN WIN
        </span>
        <span style={{ color: C.mute }}>WINWIN.NL</span>
      </div>
    </div>
  );
  const light = <Surface className="block w-full" style={{ height: 250 }} phase={top ? 1.6 : title.length * 0.4} />;
  return (
    <div data-poster style={{ width: 300, border: `6px solid ${C.ink}`, background: C.ink }}>
      {top ? words : light}
      {top ? light : words}
    </div>
  );
}

/** Three posters on a grid, rising one after the other; the middle one turned the other way up. */
function Triptych() {
  const root = useRef<HTMLDivElement>(null);
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const t = gsap.timeline({ repeat: -1 });
    t.fromTo(q("[data-slot]"), { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 1.0, ease: GLIDE, stagger: 0.16 })
      .fromTo(q("[data-line]"), { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: SNAP, stagger: 0.12 }, "-=0.35")
      .fromTo(q("[data-rise]"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: FOLLOW, stagger: 0.05 }, "-=0.4")
      .to({}, { duration: 3.6 })
      .to(q("[data-rise]"), { opacity: 0, duration: 0.3 })
      .to(q("[data-line]"), { yPercent: 110, duration: 0.4, ease: "power2.in" }, "<")
      .to(q("[data-slot]"), { y: -60, opacity: 0, duration: 0.7, ease: "power2.in", stagger: 0.1 }, "-=0.1");
    return t;
  });
  const grid = `linear-gradient(rgba(89,60,255,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(89,60,255,0.09) 1px, transparent 1px)`;
  const slots = [
    { x: 310, y: 300 },
    { x: 650, y: 200 },
    { x: 990, y: 300 },
  ];
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: C.haze, backgroundImage: grid, backgroundSize: "100px 100px" }}>
      {/* Quiet blocks behind the posters, a step deeper than the ground. */}
      <div className="absolute" style={{ left: 250, top: 640, width: 180, height: 90, background: "#D6CFF7" }} />
      <div className="absolute" style={{ left: 1260, top: 250, width: 70, height: 110, background: "#D6CFF7" }} />
      {TRIO.map((p, i) => (
        <div key={p.title} data-slot className="absolute" style={{ left: slots[i].x, top: slots[i].y }}>
          <TrioPoster {...p} />
        </div>
      ))}
    </div>
  );
}

export const CARDS: CardDef[] = [
  { id: "posterpaar", title: "Posterpaar", note: "Twee posters; het licht van elk groeit naar een eigen formaat.", w: 1200, h: 900, bg: C.mist, Art: PosterPair },
  { id: "promo", title: "Promo", note: "Een brief die zichzelf typt op een beeld van licht, met de pitch ernaast.", w: 1600, h: 1000, bg: C.haze, Art: Promo },
  { id: "rapport", title: "Rapport", note: "Een rapportomslag; het beeld gaat van vierkant naar 4:5 en terug.", w: 1200, h: 900, bg: C.mist, Art: Report },
  { id: "uitsnede", title: "Uitgesneden poster", note: "Een zwart vlak met het blok uit de hoek gesneden, door alle formaten.", w: 1200, h: 900, bg: C.ink, Art: CutPoster },
  { id: "drieluik", title: "Drieluik", note: "Gezien, gekocht, gedeeld: drie posters die na elkaar opkomen.", w: 1600, h: 1000, bg: C.haze, Art: Triptych },
];
