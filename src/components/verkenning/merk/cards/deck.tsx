"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { Surface } from "../Surface";
import { LogoMotion, Mark, Wordmark } from "../Wordmark";
import { FOLLOW, GLIDE, SNAP, useLoop } from "../motion";
import { C, MONO, SANS } from "../tokens";
import type { CardDef } from "../types";

/**
 * A Win Win deck in nine slides, after the Softchip deck of Light Rails. Where
 * their deck has a fan of light, ours has the block: a rectangle of violet
 * light that opens, grows and changes format. Every slide loops: in, a hold,
 * and out again.
 */

const W = 1600;
const H = 900;

/** Small caps meta text. */
const meta = (color: string, size = 12) => ({ fontFamily: MONO, fontSize: size, letterSpacing: "0.12em", color });

/** Lines that rise one after another out of a mask. */
function Lines({ lines, style }: { lines: string[]; style?: React.CSSProperties }) {
  return (
    <div style={style}>
      {lines.map((line) => (
        <div key={line} className="overflow-hidden" style={{ paddingBottom: "0.06em" }}>
          <div data-line>{line}</div>
        </div>
      ))}
    </div>
  );
}

/** Slide 1: the wordmark on white, a column of light underneath that opens to the full width. */
function Slide1() {
  const root = useRef<HTMLDivElement>(null);
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const t = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });
    t.fromTo(q("[data-mark]"), { yPercent: 105 }, { yPercent: 0, duration: 0.8, ease: SNAP })
      .fromTo(q("[data-column]"), { width: 64 }, { width: W, duration: 1.8, ease: GLIDE }, "-=0.2")
      .fromTo(q("[data-meta]"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: FOLLOW, stagger: 0.08 }, "-=0.8")
      .to({}, { duration: 3.4 })
      .to(q("[data-meta]"), { opacity: 0, duration: 0.3 })
      .to(q("[data-column]"), { width: 64, duration: 1.4, ease: GLIDE }, "<")
      .to(q("[data-mark]"), { yPercent: 105, duration: 0.5, ease: "power3.in" }, "-=0.4");
    return t;
  });
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: C.white }}>
      <div className="absolute inset-x-0 top-0 flex items-center justify-center" style={{ height: 520 }}>
        <div className="overflow-hidden">
          <div data-mark>
            <Wordmark color={C.ink} block style={{ height: 96, display: "block" }} />
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0" style={{ height: 380, background: C.ink }}>
        <div data-column className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2" style={{ width: 64 }}>
          <Surface className="h-full w-full" phase={0.4} />
        </div>
      </div>
      <div data-meta className="absolute" style={{ left: 56, top: 44, ...meta(C.mute) }}>
        CREATOR CAMPAGNES
      </div>
      <div data-meta className="absolute" style={{ right: 56, top: 44, ...meta(C.mute) }}>
        DECK 2026
      </div>
    </div>
  );
}

/** The formats of the block, small, as they stand in the pattern on slide 2. */
const SMALL = {
  square: { width: 170, height: 170 },
  portrait: { width: 124, height: 230 },
  landscape: { width: 236, height: 124 },
  post: { width: 150, height: 188 },
};
const ORDER = [SMALL.square, SMALL.portrait, SMALL.landscape, SMALL.post];

/** Slide 2: the wordmark on white, and on black a pattern of blocks that keep changing format. */
function Slide2() {
  const root = useRef<HTMLDivElement>(null);
  const start = [0, 1, 2, 3, 2, 0];
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const blocks = q("[data-cell]");
    const t = gsap.timeline({ repeat: -1, repeatDelay: 0.3 });
    t.fromTo(q("[data-mark]"), { yPercent: 105 }, { yPercent: 0, duration: 0.8, ease: SNAP })
      .fromTo(blocks, { scale: 0 }, { scale: 1, duration: 0.7, ease: SNAP, stagger: 0.08 }, "-=0.5");
    // Twice, every block takes the next format, one after another.
    for (const step of [1, 2]) {
      t.addLabel(`step${step}`, "+=1.3");
      blocks.forEach((block, i) => {
        t.to(block, { ...ORDER[(start[i] + step) % 4], duration: 0.7, ease: SNAP }, `step${step}+=${i * 0.08}`);
      });
    }
    t.to({}, { duration: 1.4 })
      .to(blocks, { scale: 0, duration: 0.45, ease: "power3.in", stagger: 0.04 })
      .to(q("[data-mark]"), { yPercent: 105, duration: 0.45, ease: "power3.in" }, "-=0.3")
      .set(blocks, { width: (i: number) => ORDER[start[i]].width, height: (i: number) => ORDER[start[i]].height });
    return t;
  });
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: C.white }}>
      <div className="absolute top-0 bottom-0 left-0 flex items-center justify-center" style={{ width: 640 }}>
        <div className="overflow-hidden">
          <div data-mark>
            <Wordmark color={C.ink} style={{ height: 64, display: "block" }} />
          </div>
        </div>
      </div>
      <div className="absolute top-0 right-0 bottom-0 grid grid-cols-3 grid-rows-2" style={{ left: 640, background: C.ink, padding: "70px 60px" }}>
        {start.map((f, i) => (
          <div key={i} className="flex items-center justify-center" style={{ borderLeft: i % 3 ? "1px solid rgba(243,246,255,0.08)" : undefined, borderTop: i > 2 ? "1px solid rgba(243,246,255,0.08)" : undefined }}>
            <div data-cell style={{ ...ORDER[f], flex: "none" }}>
              <Surface className="h-full w-full" phase={i * 0.9} />
            </div>
          </div>
        ))}
      </div>
      <div className="absolute" style={{ left: 56, bottom: 44, ...meta(C.mute) }}>
        HET BLOK NEEMT HET FORMAAT AAN VAN HET KANAAL
      </div>
    </div>
  );
}

/** Slide 3: the logo moving, in ink on white. */
function Slide3() {
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: C.white }}>
      <LogoMotion sequence="full" color={C.ink} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: 1400 }} />
      <div className="absolute" style={{ left: 56, top: 44, ...meta(C.mute) }}>
        WIN WIN
      </div>
      <div className="absolute" style={{ left: 56, bottom: 44, ...meta(C.mute) }}>
        TWEE KEER WIN, EN EEN BLOK ERTUSSEN.
      </div>
      <div className="absolute" style={{ right: 56, bottom: 44, ...meta(C.mute) }}>
        03
      </div>
    </div>
  );
}

/** Slide 4: from the small square, the light opens to fill the slide. */
function Slide4() {
  const root = useRef<HTMLDivElement>(null);
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const t = gsap.timeline({ repeat: -1, repeatDelay: 0.3 });
    t.fromTo(q("[data-door]"), { width: 0, height: 0 }, { width: 70, height: 70, duration: 0.6, ease: SNAP })
      .to(q("[data-door]"), { height: H, duration: 1.4, ease: GLIDE }, "+=0.5")
      .to(q("[data-door]"), { width: W, duration: 1.6, ease: GLIDE }, "-=1.2")
      .fromTo(q("[data-meta]"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: FOLLOW, stagger: 0.08 }, "-=0.4")
      .to({}, { duration: 3.6 })
      .to(q("[data-meta]"), { opacity: 0, duration: 0.3 })
      .to(q("[data-door]"), { width: 70, duration: 1.3, ease: GLIDE })
      .to(q("[data-door]"), { height: 70, duration: 1.2, ease: GLIDE }, "-=1.0")
      .to(q("[data-door]"), { width: 0, height: 0, duration: 0.45, ease: "power3.in" }, "+=0.3");
    return t;
  });
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: C.ink }}>
      <div data-door className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: 0, height: 0 }}>
        <Surface className="h-full w-full" phase={5} />
      </div>
      <div data-meta className="absolute" style={{ left: 48, top: 40, ...meta(C.paper) }}>
        WIN WIN
      </div>
      <div data-meta className="absolute" style={{ right: 48, top: 40, ...meta(C.paper) }}>
        01 — HET MIDDEN
      </div>
      <div data-meta className="absolute" style={{ left: 48, bottom: 40, ...meta(C.paper) }}>
        TUSSEN DE TWEE WOORDEN STAAT HET WERK.
      </div>
      <div data-meta className="absolute" style={{ right: 48, bottom: 40, ...meta(C.paper) }}>
        2026
      </div>
    </div>
  );
}

/** Slide 5: a claim on a dark panel, the light in a frame beside it, and a button. */
function Slide5() {
  const root = useRef<HTMLDivElement>(null);
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const t = gsap.timeline({ repeat: -1, repeatDelay: 0.3 });
    t.fromTo(q("[data-panel]"), { scaleY: 0 }, { scaleY: 1, duration: 0.9, ease: GLIDE, transformOrigin: "50% 0%" })
      .fromTo(q("[data-line]"), { yPercent: 110 }, { yPercent: 0, duration: 0.75, ease: SNAP, stagger: 0.09 }, "-=0.3")
      .fromTo(q("[data-frame]"), { scale: 0 }, { scale: 1, duration: 0.8, ease: SNAP }, "-=0.55")
      .fromTo(q("[data-button]"), { xPercent: -110 }, { xPercent: 0, duration: 0.6, ease: SNAP }, "-=0.45")
      .to(q("[data-light]"), { width: 380, height: 476, duration: 0.8, ease: SNAP }, "+=1.4")
      .to(q("[data-light]"), { width: 600, height: 340, duration: 0.8, ease: SNAP }, "+=1.4")
      .to({}, { duration: 1.2 })
      .to(q("[data-line]"), { yPercent: 110, duration: 0.4, ease: "power2.in", stagger: 0.05 })
      .to(q("[data-button]"), { xPercent: -110, duration: 0.4, ease: "power2.in" }, "<")
      .to(q("[data-frame]"), { scale: 0, duration: 0.45, ease: "power3.in" }, "<")
      .to(q("[data-panel]"), { scaleY: 0, duration: 0.6, ease: "power3.in" }, "-=0.15");
    return t;
  });
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: C.haze }}>
      <div data-panel className="absolute" style={{ left: 140, top: 110, width: 1320, height: 680, background: C.ink }}>
        <Lines
          lines={["KLEINE NAMEN,", "GROOT BEREIK"]}
          style={{ position: "absolute", left: 60, top: 54, fontFamily: SANS, fontWeight: 600, fontSize: 76, lineHeight: 0.98, letterSpacing: "-0.03em", color: C.paper }}
        />
        <div className="absolute" style={{ left: 64, top: 260, width: 400, fontFamily: SANS, fontSize: 22, lineHeight: 1.4, color: "rgba(243,246,255,0.6)" }}>
          Niet één grote naam, wel honderd kleine: de post als canvas.
        </div>
        <div data-frame className="absolute flex items-center justify-center" style={{ left: 680, top: 230, width: 600, height: 420, border: "1px solid rgba(201,192,255,0.25)" }}>
          <div data-light style={{ width: 600, height: 340 }}>
            <Surface className="h-full w-full" phase={2.2} />
          </div>
        </div>
        <div className="absolute overflow-hidden" style={{ left: 60, bottom: 56 }}>
          <div data-button className="flex" style={{ height: 52 }}>
            <span className="flex items-center" style={{ background: C.violet, padding: "0 22px", ...meta(C.paper, 14) }}>
              BEKIJK
            </span>
            <span className="flex items-center justify-center" style={{ width: 52, background: C.paper }}>
              <Mark size={18} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** One colour swatch with its name and value. */
function Swatch({ color, name, value, light, dark, style }: { color?: string; name: string; value: string; light?: boolean; dark?: boolean; style: React.CSSProperties }) {
  return (
    <div data-swatch className="absolute overflow-hidden" style={{ background: color, ...style }}>
      {light && <Surface className="absolute inset-0 h-full w-full" phase={1.7} />}
      <div className="absolute" style={{ left: 22, bottom: 20, ...meta(dark ? C.ink : C.paper, 11) }}>
        <div>{name}</div>
        <div style={{ opacity: 0.6 }}>{value}</div>
      </div>
    </div>
  );
}

/** Slide 6: the typeface and the colours. */
function Slide6() {
  const root = useRef<HTMLDivElement>(null);
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const t = gsap.timeline({ repeat: -1, repeatDelay: 0.3 });
    t.fromTo(q("[data-aa]"), { yPercent: 105 }, { yPercent: 0, duration: 0.9, ease: SNAP })
      .fromTo(q("[data-swatch]"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: SNAP, stagger: 0.09 }, "-=0.6")
      .fromTo(q("[data-spec]"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: FOLLOW, stagger: 0.08 }, "-=0.5")
      .to({}, { duration: 3.6 })
      .to(q("[data-spec]"), { opacity: 0, duration: 0.3 })
      .to(q("[data-swatch]"), { clipPath: "inset(100% 0 0% 0)", duration: 0.5, ease: "power3.in", stagger: 0.05 }, "<")
      .to(q("[data-aa]"), { yPercent: 105, duration: 0.5, ease: "power3.in" }, "-=0.3");
    return t;
  });
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: C.paper }}>
      <div data-spec className="absolute" style={{ left: 56, top: 44, ...meta(C.ink) }}>
        LETTER
      </div>
      <div className="absolute overflow-hidden" style={{ left: 70, top: 120 }}>
        <div data-aa style={{ fontFamily: SANS, fontWeight: 600, fontSize: 380, lineHeight: 0.9, letterSpacing: "-0.04em", color: C.violet }}>Aa</div>
      </div>
      <div data-spec className="absolute" style={{ left: 76, top: 500, fontFamily: SANS, fontWeight: 300, fontSize: 30, lineHeight: 1.3, color: C.ink }}>
        Hanken Grotesk, voor titels en zinnen.
        <br />
        <span style={{ color: C.mute }}>Het woordmerk is getekend, geen letter.</span>
      </div>
      <div data-spec className="absolute" style={{ left: 76, top: 640 }}>
        <Wordmark color={C.ink} style={{ height: 64, display: "block" }} />
      </div>
      <div data-spec className="absolute" style={{ left: 56, bottom: 44, ...meta(C.ink) }}>
        HANKEN GROTESK · WINWIN WOORDMERK
      </div>
      <Swatch color={C.ink} name="INK" value="#0B0A0D" style={{ left: 800, top: 0, width: 800, height: 330 }} />
      <Swatch color={C.violet} name="VIOLET" value="#593CFF" style={{ left: 800, top: 330, width: 400, height: 300 }} />
      <Swatch light name="LICHT" value="VIOLET · GRAIN" style={{ left: 1200, top: 330, width: 400, height: 300 }} />
      <Swatch color={C.deep} name="DIEP" value="#1D0F66" style={{ left: 800, top: 630, width: 267, height: 270 }} />
      <Swatch color={C.lilac} name="LILA" value="#C9C0FF" dark style={{ left: 1067, top: 630, width: 267, height: 270 }} />
      <Swatch color={C.white} name="PAPIER" value="#F3F6FF" dark style={{ left: 1334, top: 630, width: 266, height: 270, background: "#FFFFFF", borderLeft: "1px solid #E6E4EE" }} />
    </div>
  );
}

const PILLARS = [
  { title: "Merk", text: "Wie er betaalt, en wat het wil worden.", bg: C.white, ink: C.ink, x: 150, y: 410 },
  { title: "Maker", text: "Wie het maakt, met een eigen publiek.", bg: C.ink, ink: C.paper, x: 500, y: 170 },
  { title: "Formaat", text: "Het blok neemt het formaat aan van het kanaal.", bg: C.deep, ink: C.paper, x: 850, y: 300 },
  { title: "Bereik", text: "Gezien, gekocht, gedeeld.", bg: C.white, ink: C.ink, x: 1200, y: 120 },
];

/** Slide 7: four cards fly in over the light. */
function Slide7() {
  const root = useRef<HTMLDivElement>(null);
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const t = gsap.timeline({ repeat: -1, repeatDelay: 0.3 });
    t.fromTo(q("[data-card]"), { y: 900 }, { y: 0, duration: 0.9, ease: SNAP, stagger: 0.12 })
      .to({}, { duration: 3.6 })
      .to(q("[data-card]"), { y: -900, duration: 1.0, ease: GLIDE, stagger: 0.08 });
    return t;
  });
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: C.ink }}>
      <Surface className="absolute inset-0 h-full w-full" phase={3.3} />
      {PILLARS.map((p) => (
        <div key={p.title} data-card className="absolute flex flex-col justify-between" style={{ left: p.x, top: p.y, width: 250, height: 340, background: p.bg, padding: "22px 22px 24px", color: p.ink }}>
          <div className="flex items-center gap-2" style={meta(p.ink, 10)}>
            <Mark size={10} />
            WIN WIN
          </div>
          <div style={{ fontFamily: SANS, fontWeight: 300, fontSize: 46, letterSpacing: "-0.03em", lineHeight: 1 }}>{p.title}</div>
          <div>
            <div style={{ width: 40, height: 1, background: p.ink, opacity: 0.5, marginBottom: 12 }} />
            <div style={{ fontFamily: SANS, fontSize: 16, lineHeight: 1.35, opacity: 0.8 }}>{p.text}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Slide 8: one card with a case and its number, opening out of the small square. */
function Slide8() {
  const root = useRef<HTMLDivElement>(null);
  const number = useRef<HTMLSpanElement>(null);
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const count = { v: 0 };
    const t = gsap.timeline({ repeat: -1, repeatDelay: 0.3 });
    t.fromTo(q("[data-card]"), { width: 0, height: 0 }, { width: 70, height: 70, duration: 0.5, ease: SNAP })
      .to(q("[data-card]"), { width: 600, duration: 0.8, ease: SNAP }, "+=0.3")
      .to(q("[data-card]"), { height: 620, duration: 0.8, ease: SNAP }, "-=0.62")
      .fromTo(q("[data-line]"), { yPercent: 110 }, { yPercent: 0, duration: 0.75, ease: SNAP, stagger: 0.09 }, "-=0.3")
      .fromTo(q("[data-rise]"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: FOLLOW, stagger: 0.08 }, "-=0.5")
      .fromTo(
        count,
        { v: 0 },
        {
          v: 4.1,
          duration: 1.4,
          ease: "power3.out",
          onUpdate: () => {
            if (number.current) number.current.textContent = `${count.v.toFixed(1).replace(".", ",")}M`;
          },
        },
        "-=0.6",
      )
      .to({}, { duration: 3.2 })
      .to(q("[data-rise], [data-line]"), { opacity: 0, duration: 0.3 })
      .to(q("[data-card]"), { width: 70, height: 70, duration: 0.7, ease: GLIDE })
      .to(q("[data-card]"), { width: 0, height: 0, duration: 0.4, ease: "power3.in" }, "+=0.2")
      .set(q("[data-line]"), { opacity: 1 });
    return t;
  });
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: C.ink }}>
      <Surface className="absolute inset-0 h-full w-full" phase={6.1} />
      <div data-card className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden" style={{ width: 0, height: 0, background: C.white }}>
        <div className="absolute" style={{ left: 44, top: 40, width: 512 }}>
          <div data-rise className="flex items-center gap-3" style={meta(C.ink)}>
            <Mark size={12} />
            BYD × WIN WIN
          </div>
          <Lines
            lines={["Twaalf creators,", "één proefrit."]}
            style={{ marginTop: 46, fontFamily: SANS, fontWeight: 300, fontSize: 58, lineHeight: 1.02, letterSpacing: "-0.035em", color: C.ink, whiteSpace: "nowrap" }}
          />
        </div>
        <div className="absolute" style={{ left: 44, bottom: 40, width: 512 }}>
          <div data-rise style={{ height: 1, background: C.ink, opacity: 0.15, marginBottom: 22 }} />
          <div className="flex items-end justify-between">
            <span data-rise ref={number} style={{ fontFamily: SANS, fontWeight: 600, fontSize: 112, lineHeight: 0.9, letterSpacing: "-0.04em", color: C.violet }}>
              4,1M
            </span>
            <span data-rise style={{ ...meta(C.mute), paddingBottom: 8 }}>
              WEERGAVEN
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Slide 9: the close, the logo moving large on black. */
function Slide9() {
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: C.ink }}>
      <LogoMotion sequence="full" color={C.paper} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: 1500, marginTop: -30 }} />
      <div className="absolute inset-x-0 text-center" style={{ bottom: 70, ...meta(C.paper, 14) }}>
        WINWIN.NL
      </div>
      <div className="absolute" style={{ left: 48, top: 40, ...meta("rgba(243,246,255,0.5)") }}>
        DANK JE
      </div>
      <div className="absolute" style={{ right: 48, top: 40, ...meta("rgba(243,246,255,0.5)") }}>
        09
      </div>
    </div>
  );
}

const slide = (n: number, note: string, bg: string, Art: () => ReactNode): CardDef => ({
  id: `dia-${n}`,
  title: `Deck · dia ${n}`,
  note,
  w: W,
  h: H,
  bg,
  Art: Art as CardDef["Art"],
});

export const CARDS: CardDef[] = [
  slide(1, "Het woordmerk, en een kolom licht die opengaat tot de hele breedte.", C.white, Slide1),
  slide(2, "Het woordmerk naast een patroon van blokken die van formaat wisselen.", C.white, Slide2),
  slide(3, "Het logo in beweging, in zwart op wit.", C.white, Slide3),
  slide(4, "Uit het kleine vierkant gaat het licht open tot de hele dia.", C.ink, Slide4),
  slide(5, "Een claim op een donker vlak, het licht in een kader, en een knop.", C.haze, Slide5),
  slide(6, "De letter en de kleuren, met het licht als eigen kleur.", C.paper, Slide6),
  slide(7, "Vier kaarten vliegen in over het licht.", C.ink, Slide7),
  slide(8, "Eén case, die uit het kleine vierkant opengaat.", C.ink, Slide8),
  slide(9, "Het slot: het logo groot in beweging.", C.ink, Slide9),
];
