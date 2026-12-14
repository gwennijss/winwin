"use client";

import { useRef } from "react";
import gsap from "gsap";
import { Surface } from "../Surface";
import { Mark, Wordmark } from "../Wordmark";
import { FOLLOW, GLIDE, SNAP, useLoop } from "../motion";
import { C, MONO, SANS } from "../tokens";
import type { CardDef } from "../types";

/**
 * The web cards, after Light Rails: a title panel, the channels, a site hero
 * and a release note. The block is always the light, and it takes the format
 * of whatever it is shown on.
 */

/** A warm, quiet ground for the title panel. */
const WARM = "#EFEDE8";

/** One or more lines that rise into view through a mask. */
function Lines({ lines, attr = "data-line" }: { lines: string[]; attr?: string }) {
  return (
    <>
      {lines.map((line) => (
        <div key={line} className="overflow-hidden" style={{ paddingBottom: "0.06em" }}>
          <div {...{ [attr]: "" }}>{line}</div>
        </div>
      ))}
    </>
  );
}

/** A title panel: the claim on a warm ground, and a tall block of light whose width snaps between formats. */
function TitlePanel() {
  const root = useRef<HTMLDivElement>(null);
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const ratio = q("[data-ratio]")[0];
    const say = (text: string) => () => {
      if (ratio) ratio.textContent = text;
    };
    const t = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });
    t.call(say("9:16"))
      .fromTo(q("[data-block]"), { width: 0 }, { width: 562, duration: 1.2, ease: GLIDE })
      .fromTo(q("[data-line]"), { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: SNAP, stagger: 0.09 }, "-=0.45")
      .fromTo(q("[data-rise]"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: FOLLOW, stagger: 0.08 }, "-=0.5")
      .to({}, { duration: 1.6 })
      .call(say("4:5"))
      .to(q("[data-block]"), { width: 800, duration: 0.8, ease: SNAP })
      .to({}, { duration: 1.6 })
      .call(say("9:16"))
      .to(q("[data-block]"), { width: 562, duration: 0.8, ease: SNAP })
      .to({}, { duration: 1.2 })
      .to(q("[data-rise]"), { opacity: 0, duration: 0.35 })
      .to(q("[data-line]"), { yPercent: 110, duration: 0.45, ease: "power2.in", stagger: 0.05 }, "<")
      .to(q("[data-block]"), { width: 0, duration: 1.0, ease: GLIDE }, "-=0.2");
    return t;
  });
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: WARM }}>
      <div data-rise className="absolute flex items-center gap-4" style={{ left: 64, top: 58 }}>
        <Wordmark color={C.ink} style={{ height: 22 }} />
      </div>
      <div data-rise className="absolute" style={{ left: 64, top: 104, fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em", color: C.mute }}>
        CREATOR CAMPAGNES · 2026
      </div>
      <div className="absolute" style={{ left: 60, bottom: 64, fontFamily: SANS, fontWeight: 300, fontSize: 124, lineHeight: 0.98, letterSpacing: "-0.045em", color: C.ink }}>
        <Lines lines={["Win Win", "voor merken"]} />
      </div>
      <div data-block className="absolute top-0 right-0 bottom-0 overflow-hidden" style={{ width: 562 }}>
        <Surface className="absolute top-0 right-0 h-full" style={{ width: 1000 }} phase={0.7} />
        <span data-ratio className="absolute" style={{ left: 24, bottom: 22, fontFamily: MONO, fontSize: 12, letterSpacing: "0.12em", color: C.paper }}>
          9:16
        </span>
      </div>
    </div>
  );
}

/** The channels, each with the format the block takes when it shows up there. */
const CHANNELS = [
  { name: "TIKTOK", label: "TikTok", ratio: "9:16", w: 169, h: 300, tile: { x: 230, y: 210 }, port: { x: 600, y: 430 } },
  { name: "LINKEDIN", label: "LinkedIn", ratio: "1:1", w: 300, h: 300, tile: { x: 1282, y: 190 }, port: { x: 1000, y: 430 } },
  { name: "INSTAGRAM", label: "Instagram", ratio: "4:5", w: 240, h: 300, tile: { x: 270, y: 690 }, port: { x: 600, y: 530 } },
  { name: "YOUTUBE", label: "YouTube", ratio: "16:9", w: 420, h: 236, tile: { x: 1250, y: 700 }, port: { x: 1000, y: 530 } },
];
/** The order the channels light up in. */
const ROUND = [0, 2, 1, 3];
const TILE = 96;
const CENTRE = { x: 800, y: 480 };

/** An orthogonal line from a tile to the block: out of the tile sideways, up or down, then in. */
function route(i: number) {
  const ch = CHANNELS[i];
  const left = ch.tile.x < CENTRE.x;
  const x0 = left ? ch.tile.x + TILE + 24 : ch.tile.x;
  const y0 = ch.tile.y + TILE / 2;
  const mid = (x0 + ch.port.x) / 2;
  return `M${x0} ${y0} H${mid} V${ch.port.y} H${ch.port.x}`;
}

/** The block in the middle, the channels around it; a pulse runs in and the block takes that channel's format. */
function Channels() {
  const root = useRef<HTMLDivElement>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const pulse = q("[data-pulse]")[0] as HTMLElement | undefined;
    const label = q("[data-format]")[0];
    const t = gsap.timeline({ repeat: -1 });
    ROUND.forEach((i) => {
      const ch = CHANNELS[i];
      const path = paths.current[i];
      if (!path) return;
      const length = path.getTotalLength();
      const run = { p: 0 };
      t.set(q(`[data-wire="${i}"]`), { stroke: C.violet })
        .to(q(`[data-tile="${i}"]`), { backgroundColor: C.ink, color: C.paper, duration: 0.25, ease: "power2.out" }, "<")
        .set(pulse ?? {}, { opacity: 1 })
        .fromTo(
          run,
          { p: 0 },
          {
            p: 1,
            duration: 1.0,
            ease: "power2.inOut",
            onUpdate: () => {
              const pt = path.getPointAtLength(run.p * length);
              if (pulse) pulse.style.transform = `translate(${pt.x - 6}px, ${pt.y - 6}px)`;
            },
          },
        )
        .set(pulse ?? {}, { opacity: 0 })
        // On arrival the block takes the channel's format.
        .to(q("[data-block]"), { width: ch.w, height: ch.h, duration: 0.75, ease: SNAP })
        .call(() => {
          if (label) label.textContent = `${ch.name} · ${ch.ratio}`;
        }, [], "<")
        .to({}, { duration: 1.5 })
        .to(q(`[data-wire="${i}"]`), { stroke: "rgba(11,10,13,0.22)", duration: 0.4 })
        .to(q(`[data-tile="${i}"]`), { backgroundColor: C.white, color: C.ink, duration: 0.4 }, "<");
    });
    return t;
  });
  return (
    <div
      ref={root}
      className="relative h-full w-full overflow-hidden"
      style={{
        background: C.mist,
        backgroundImage:
          "linear-gradient(rgba(11,10,13,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(11,10,13,0.055) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1600 1000" aria-hidden>
        {CHANNELS.map((_, i) => (
          <path
            key={i}
            data-wire={i}
            ref={(p) => {
              paths.current[i] = p;
            }}
            d={route(i)}
            fill="none"
            stroke="rgba(11,10,13,0.22)"
            strokeWidth={2}
          />
        ))}
      </svg>
      <div data-block className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: CENTRE.x, top: CENTRE.y, width: 169, height: 300 }}>
        <Surface className="h-full w-full" phase={1.4} />
      </div>
      <div className="absolute flex -translate-x-1/2 items-center gap-3" style={{ left: CENTRE.x, top: CENTRE.y + 186, background: C.white, padding: "10px 16px", border: "1px solid rgba(11,10,13,0.12)" }}>
        <Mark size={11} />
        <span style={{ fontFamily: SANS, fontSize: 16, color: C.ink }}>Win Win</span>
        <span data-format style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.1em", color: C.mute }}>
          TIKTOK · 9:16
        </span>
      </div>
      {CHANNELS.map((ch, i) => (
        <div key={ch.name} className="absolute" style={{ left: ch.tile.x, top: ch.tile.y }}>
          <div
            data-tile={i}
            className="flex flex-col justify-between"
            style={{ width: TILE + 24, height: TILE, background: C.white, color: C.ink, border: "1px solid rgba(11,10,13,0.14)", padding: 12 }}
          >
            <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.08em" }}>{ch.ratio}</span>
            <span style={{ fontFamily: SANS, fontSize: 16, letterSpacing: "-0.01em" }}>{ch.label}</span>
          </div>

        </div>
      ))}
      <span data-pulse className="absolute top-0 left-0" style={{ width: 12, height: 12, background: C.violet, opacity: 0 }} />
      <div className="absolute" style={{ left: 64, bottom: 54, fontFamily: SANS, fontSize: 18, color: C.ink }}>
        Het blok neemt het formaat aan van het kanaal.
      </div>
      <div className="absolute" style={{ right: 64, bottom: 56, fontFamily: MONO, fontSize: 11, letterSpacing: "0.14em", color: C.mute }}>
        WIN WIN · KANALEN
      </div>
    </div>
  );
}

const RATIOS = [
  { label: "9:16", w: 285 },
  { label: "4:5", w: 405 },
  { label: "1:1", w: 506 },
  { label: "16:9", w: 900 },
];

/** A site hero: nav, headline, a note, and a wide banner of light that walks through the formats. */
function SiteHero() {
  const root = useRef<HTMLDivElement>(null);
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const mark = (i: number) => () => {
      q("[data-r]").forEach((node, k) => {
        (node as HTMLElement).style.color = k === i ? C.violet : C.mute;
      });
    };
    const t = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });
    t.call(mark(-1))
      .fromTo(q("[data-nav]"), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.5, ease: FOLLOW, stagger: 0.05 })
      .fromTo(q("[data-line]"), { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: SNAP, stagger: 0.09 }, "-=0.2")
      .fromTo(q("[data-rise]"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: FOLLOW, stagger: 0.08 }, "-=0.5")
      .fromTo(q("[data-banner]"), { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.1, ease: GLIDE }, "-=0.5")
      .to({}, { duration: 1.4 });
    // The banner takes each format in turn, then opens wide again.
    RATIOS.forEach((r, i) => {
      t.call(mark(i)).to(q("[data-frame]"), { width: r.w, duration: 0.8, ease: SNAP }).to({}, { duration: 1.1 });
    });
    t.call(mark(-1)).to(q("[data-frame]"), { width: 1472, duration: 0.9, ease: SNAP }).to({}, { duration: 1.4 });
    t.to(q("[data-rise], [data-nav]"), { opacity: 0, duration: 0.4 })
      .to(q("[data-line]"), { yPercent: 110, duration: 0.45, ease: "power2.in", stagger: 0.05 }, "<")
      .to(q("[data-banner]"), { clipPath: "inset(100% 0 0 0)", duration: 0.9, ease: GLIDE }, "-=0.2");
    return t;
  });
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: C.mist }}>
      <div className="absolute inset-x-0 top-0 flex items-center" style={{ padding: "44px 64px 0" }}>
        <div data-nav>
          <Wordmark color={C.ink} block style={{ height: 24 }} />
        </div>
        <div className="ml-auto flex items-center gap-10" style={{ fontFamily: SANS, fontSize: 16, color: C.ink }}>
          {["Werk", "Formats", "Over"].map((item) => (
            <span key={item} data-nav>
              {item}
            </span>
          ))}
          <span data-nav style={{ background: C.ink, color: C.paper, padding: "12px 20px", fontSize: 15 }}>
            Plan een gesprek
          </span>
        </div>
      </div>
      <div className="absolute" style={{ left: 60, top: 150, fontFamily: SANS, fontWeight: 300, fontSize: 112, lineHeight: 0.98, letterSpacing: "-0.045em", color: C.ink }}>
        <Lines lines={["Merken die", "bewegen"]} />
      </div>
      <div className="absolute" style={{ left: 1000, top: 186, width: 470 }}>
        <span data-rise className="inline-flex items-center gap-2" style={{ background: C.violet, color: C.paper, padding: "7px 10px", fontFamily: MONO, fontSize: 11, letterSpacing: "0.1em" }}>
          NIEUW: CASES ALS POST
        </span>
        <p data-rise style={{ marginTop: 18, fontFamily: SANS, fontSize: 18, lineHeight: 1.45, color: C.mute }}>
          Niet één grote naam, wel honderd kleine. Wij koppelen merken aan creators en maken campagnes die op elk scherm passen.
        </p>
      </div>
      <div data-banner className="absolute flex justify-center" style={{ left: 64, right: 64, top: 430, bottom: 64 }}>
        <div data-frame className="relative h-full" style={{ width: 1472 }}>
          <Surface className="h-full w-full" phase={2.6} />
          <div className="absolute flex items-center gap-2" style={{ left: 18, bottom: 18, background: C.white, padding: "7px 10px", fontFamily: MONO, fontSize: 11, letterSpacing: "0.08em", whiteSpace: "nowrap" }}>
            {RATIOS.map((r, i) => (
              <span key={r.label} className="flex items-center gap-2">
                <span data-r style={{ color: C.mute }}>
                  {r.label}
                </span>
                {i < RATIOS.length - 1 && <span style={{ color: "rgba(11,10,13,0.25)" }}>·</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const NEWS = [
  { title: "Cases als post", line: "Het werk als post, met de cijfers erbij." },
  { title: "Live cijfers", line: "Bereik en weergaven terwijl de campagne loopt." },
  { title: "Het blok in elk formaat", line: "9:16, 4:5, 1:1 en 16:9, en altijd één merk." },
  { title: "Creatorbank", line: "Niet één grote naam, wel honderd kleine." },
];

/** A release note: a sheet with the light on the left and what is new on the right. */
function ReleaseNote() {
  const root = useRef<HTMLDivElement>(null);
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const t = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });
    t.fromTo(q("[data-sheet]"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: FOLLOW })
      .fromTo(q("[data-light]"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: GLIDE }, "-=0.3")
      .fromTo(q("[data-line]"), { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: SNAP }, "-=0.7")
      .fromTo(q("[data-rise]"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: FOLLOW, stagger: 0.06 }, "-=0.5")
      .fromTo(q("[data-rule]"), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: FOLLOW, stagger: 0.1, transformOrigin: "0% 50%" }, "-=0.3")
      .fromTo(q("[data-item]"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: SNAP, stagger: 0.12 }, "<0.1")
      .fromTo(q("[data-cta]"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: FOLLOW, stagger: 0.08 }, "-=0.2")
      .to({}, { duration: 3.6 })
      .to(q("[data-sheet]"), { opacity: 0, y: -16, duration: 0.6, ease: "power2.in" })
      .set(q("[data-line]"), { yPercent: 110 });
    return t;
  });
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: C.mist }}>
      <div data-sheet className="absolute" style={{ left: 120, top: 110, width: 1360, height: 780, background: C.white }}>
        <div data-light className="absolute" style={{ left: 40, top: 40, width: 560, height: 700 }}>
          <Surface className="h-full w-full" phase={0.3} />
          <span className="absolute flex items-center gap-2" style={{ left: 20, top: 20, background: C.white, padding: "7px 10px", fontFamily: MONO, fontSize: 11, letterSpacing: "0.12em", color: C.ink }}>
            <Mark size={9} />
            NIEUW
          </span>
        </div>
        <div className="absolute flex flex-col" style={{ left: 680, top: 56, right: 64, bottom: 48 }}>
          <div data-rise>
            <Wordmark color={C.ink} style={{ height: 18 }} />
          </div>
          <div style={{ marginTop: 26, fontFamily: SANS, fontWeight: 300, fontSize: 104, lineHeight: 0.98, letterSpacing: "-0.045em", color: C.ink }}>
            <Lines lines={["Win Win 2.0"]} />
          </div>
          <div data-rise style={{ marginTop: 10, fontFamily: SANS, fontSize: 19, color: C.mute }}>
            Alles wat nieuw is.
          </div>
          <div style={{ marginTop: 34 }}>
            {NEWS.map((n, i) => (
              <div key={n.title}>
                <div data-rule style={{ height: 1, background: "rgba(11,10,13,0.12)" }} />
                <div data-item className="flex gap-6" style={{ padding: "15px 0" }}>
                  <span style={{ fontFamily: MONO, fontSize: 12, color: C.violet, paddingTop: 4, width: 22 }}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <div style={{ fontFamily: SANS, fontSize: 20, color: C.ink, letterSpacing: "-0.01em" }}>{n.title}</div>
                    <div style={{ fontFamily: SANS, fontSize: 15, color: C.mute, marginTop: 3 }}>{n.line}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-auto flex items-center gap-6">
            <span data-cta style={{ background: C.ink, color: C.paper, padding: "13px 20px", fontFamily: SANS, fontSize: 15 }}>
              Bekijk de cases
            </span>
            <span data-cta style={{ fontFamily: SANS, fontSize: 15, color: C.ink, borderBottom: `1px solid ${C.ink}` }}>
              Lees verder
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export const CARDS: CardDef[] = [
  { id: "titel", title: "Titelvlak", note: "De claim op een warme grond, en een blok licht dat van formaat wisselt.", w: 1600, h: 1000, bg: WARM, Art: TitlePanel },
  { id: "kanalen", title: "Kanalen", note: "Een puls loopt binnen en het blok neemt het formaat van dat kanaal aan.", w: 1600, h: 1000, bg: C.mist, Art: Channels },
  { id: "website", title: "Website", note: "Een homepage, met een banner van licht die door de formaten loopt.", w: 1600, h: 1000, bg: C.mist, Art: SiteHero },
  { id: "nieuw", title: "Nieuw", note: "Een release note: licht links, wat er nieuw is rechts.", w: 1600, h: 1000, bg: C.mist, Art: ReleaseNote },
];
