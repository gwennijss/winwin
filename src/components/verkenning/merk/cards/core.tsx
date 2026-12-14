"use client";

import { useRef } from "react";
import gsap from "gsap";
import { Surface } from "../Surface";
import { LogoMotion, Mark, Wordmark } from "../Wordmark";
import { FOLLOW, GLIDE, SNAP, useLoop } from "../motion";
import { C, MONO, SANS } from "../tokens";
import type { CardDef } from "../types";

/**
 * The first cards, after Light Rails: a question on a screen, a spread, an
 * editorial page and a banner. Where Light Rails has its fan of light, Win Win
 * has its block: a rectangle of violet light that takes the formats of the
 * logo. Everything else is black, white and one violet.
 */

const QUESTIONS = [
  "Hoe word je gezien zonder één grote naam?",
  "Welke creators passen bij ons merk?",
  "Wat levert een proefrit met twaalf creators op?",
];

/** A question being typed into a bar, over the block that changes format behind it. */
function QuestionBar() {
  const root = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const t = gsap.timeline({ repeat: -1 });
    const formats = [
      { width: 520, height: 720 },
      { width: 660, height: 660 },
      { width: 900, height: 560 },
    ];
    QUESTIONS.forEach((question, i) => {
      const typed = { n: 0 };
      // The block takes its next format before the question comes.
      t.to(q("[data-block]"), { ...formats[i], duration: 0.8, ease: SNAP });
      t.fromTo(
        typed,
        { n: 0 },
        {
          n: question.length,
          duration: question.length * 0.035,
          ease: "none",
          onUpdate: () => {
            if (text.current) text.current.textContent = question.slice(0, Math.round(typed.n));
          },
        },
        "+=0.2",
      );
      // The send button lights up once the question is complete.
      t.fromTo(q("[data-send]"), { scale: 1 }, { scale: 1.35, duration: 0.18, ease: "power2.out", yoyo: true, repeat: 1 }, "+=0.15");
      t.to({}, { duration: 1.8 });
      t.to(text.current, { opacity: 0, duration: 0.25 });
      t.set(text.current, { opacity: 1, textContent: "" });
    });
    t.to(q("[data-caret]"), { opacity: 0, duration: 0.5, repeat: -1, yoyo: true, ease: "steps(1)" }, 0);
    return t;
  });
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: C.ink }}>
      <div data-block className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: 520, height: 720 }}>
        <Surface className="h-full w-full" />
      </div>
      <div className="absolute flex items-center" style={{ left: 150, right: 150, top: 300, height: 104, background: C.white }}>
        <span style={{ fontFamily: SANS, fontSize: 34, color: C.ink, paddingLeft: 36, letterSpacing: "-0.01em" }}>
          <span ref={text} />
          <span data-caret style={{ display: "inline-block", width: 3, height: 36, background: C.violet, marginLeft: 3, verticalAlign: "-5px" }} />
        </span>
        <span data-send className="absolute" style={{ right: 32, top: 38, width: 28, height: 28, background: C.violet }} />
      </div>
      <Wordmark color={C.paper} className="absolute" style={{ left: 150, bottom: 64, height: 26 }} />
      <span className="absolute" style={{ right: 150, bottom: 66, fontFamily: MONO, fontSize: 13, letterSpacing: "0.08em", color: "rgba(243,246,255,0.55)" }}>
        VRAAG HET DE MAKERS
      </span>
    </div>
  );
}

/** Two pages: a white page with the title slides in over a page of light. */
function BrandSpread() {
  const root = useRef<HTMLDivElement>(null);
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const t = gsap.timeline({ repeat: -1, repeatDelay: 0.6 });
    t.fromTo(q("[data-page]"), { xPercent: -100 }, { xPercent: 0, duration: 1.2, ease: GLIDE })
      .fromTo(q("[data-line]"), { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: SNAP, stagger: 0.09 }, "-=0.35")
      .fromTo(q("[data-rise]"), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: FOLLOW, stagger: 0.08 }, "-=0.5")
      .to({}, { duration: 3.6 })
      .to(q("[data-rise]"), { opacity: 0, duration: 0.4 })
      .to(q("[data-page]"), { xPercent: -100, duration: 1.0, ease: GLIDE }, "-=0.1")
      .set(q("[data-line]"), { yPercent: 110 });
    return t;
  });
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: C.ink }}>
      <Surface className="absolute inset-0 h-full w-full" phase={3} />
      {/* The right page. */}
      <div className="absolute" style={{ right: 56, top: 52, textAlign: "right", fontFamily: MONO, fontSize: 12, lineHeight: 1.6, letterSpacing: "0.12em", color: C.paper }}>
        <div data-rise>WIN WIN</div>
        <div data-rise>CASEBOOK 2026</div>
      </div>
      <div className="absolute" style={{ left: 860, bottom: 70, color: C.paper }}>
        <div data-rise style={{ fontFamily: SANS, fontWeight: 300, fontSize: 64, lineHeight: 1.02, letterSpacing: "-0.03em" }}>
          Gezien, gekocht,
          <br />
          gedeeld.
        </div>
        <div data-rise style={{ width: 120, height: 1, background: C.paper, margin: "28px 0 16px" }} />
        <div data-rise style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em" }}>WAAR CONTENT CAMPAGNE WORDT</div>
      </div>
      {/* The left page. */}
      <div data-page className="absolute top-0 bottom-0 left-0" style={{ width: 800, background: C.white }}>
        <div className="absolute" style={{ left: 64, top: 58, fontFamily: SANS, fontWeight: 300, fontSize: 92, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.ink }}>
          {["Twee keer", "winnen."].map((line) => (
            <div key={line} className="overflow-hidden" style={{ paddingBottom: 6 }}>
              <div data-line>{line}</div>
            </div>
          ))}
        </div>
        <div className="absolute" style={{ left: 22, top: 500, transform: "rotate(-90deg)", transformOrigin: "left top", fontFamily: MONO, fontSize: 11, letterSpacing: "0.2em", color: C.mute }}>
          WIN WIN · CREATOR CAMPAGNES
        </div>
        <div data-rise className="absolute" style={{ left: 430, bottom: 64, fontFamily: SANS, fontSize: 26, lineHeight: 1.18, color: C.ink }}>
          <div className="flex items-center gap-3">
            <Mark size={16} />
            <span style={{ letterSpacing: "0.02em" }}>CREATORS</span>
          </div>
          <div style={{ paddingLeft: 28 }}>
            met <span style={{ color: C.violet }}>bereik</span>
          </div>
          <div style={{ paddingLeft: 28, letterSpacing: "0.02em" }}>OP SCHAAL</div>
        </div>
      </div>
    </div>
  );
}

const MANIFEST = {
  a: "WIN WIN IS EEN STUDIO\nVOOR CREATOR CAMPAGNES.\nKIES EEN FORMAAT,\nVIND DE MAKERS,\nLAAT HET WERK DELEN.",
  b: "ELKE CAMPAGNE STAAT TUSSEN\nTWEE WINNAARS: HET MERK\nEN DE MAKER.\n\nNIEUW DIT SEIZOEN:\nCASES ALS POST, CIJFERS LIVE",
  c: "GEMAAKT IN NEDERLAND,\nVOOR MERKEN DIE WILLEN\nDAT HUN NAAM BEWEEGT,\nOP ELK SCHERM.",
  d: "LINKEDIN, INSTA, TIKTOK.\nMAAKT HELEMAAL NIET UIT.\nHET FORMAAT VOLGT\nHET KANAAL.",
};

/** An editorial page: a column of light, columns of small text, the wordmark across the foot. */
function EditorialGrid() {
  const root = useRef<HTMLDivElement>(null);
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const t = gsap.timeline({ repeat: -1 });
    t.fromTo(q("[data-col]"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: FOLLOW, stagger: 0.12 })
      .to(q("[data-light]"), { width: 820, duration: 0.9, ease: SNAP }, 2.6)
      .to(q("[data-light]"), { width: 520, duration: 0.9, ease: SNAP }, 7.2)
      .to(q("[data-col]"), { opacity: 0, duration: 0.5, stagger: 0.05 }, 10.4)
      .to({}, { duration: 0.6 });
    return t;
  });
  const block = (text: string) => <div style={{ whiteSpace: "pre-line" }}>{text}</div>;
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: C.ink }}>
      <div data-light className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2" style={{ width: 520 }}>
        <Surface className="h-full w-full" phase={1.2} />
      </div>
      <div className="absolute inset-x-0 top-0 grid grid-cols-4" style={{ padding: "34px 40px", fontFamily: MONO, fontSize: 13, letterSpacing: "0.1em", color: C.paper }}>
        <span>INDEX</span>
        <span>WERK</span>
        <span>FORMATS</span>
        <span className="text-right">CONTACT</span>
      </div>
      <div className="absolute inset-x-0 grid grid-cols-4" style={{ top: 120, padding: "0 40px", fontFamily: MONO, fontSize: 12, lineHeight: 1.5, letterSpacing: "0.08em", color: C.paper }}>
        <span />
        <div data-col>{block(MANIFEST.a)}</div>
        <span />
        <div data-col>{block(MANIFEST.b)}</div>
      </div>
      <div className="absolute inset-x-0 grid grid-cols-4" style={{ top: 420, padding: "0 40px", fontFamily: MONO, fontSize: 12, lineHeight: 1.5, letterSpacing: "0.08em", color: C.paper }}>
        <div data-col>{block(MANIFEST.c)}</div>
        <div data-col>{block(MANIFEST.d)}</div>
      </div>
      <LogoMotion color={C.paper} className="absolute" style={{ left: 30, right: 30, bottom: 20 }} />
    </div>
  );
}

/** A banner in three panels: the light, the violet with the claim, a white panel; steps underneath. */
function SplitBanner() {
  const root = useRef<HTMLDivElement>(null);
  useLoop(root, (el) => {
    const q = gsap.utils.selector(el);
    const t = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });
    t.fromTo(q("[data-violet]"), { scaleY: 0 }, { scaleY: 1, duration: 0.8, ease: SNAP, transformOrigin: "50% 100%" })
      .fromTo(q("[data-claim]"), { yPercent: 110 }, { yPercent: 0, duration: 0.75, ease: SNAP, stagger: 0.08 }, "-=0.35")
      .fromTo(q("[data-white]"), { xPercent: 100, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.8, ease: SNAP }, "-=0.6")
      .fromTo(q("[data-step]"), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: FOLLOW, stagger: 0.07, transformOrigin: "100% 50%" }, "-=0.6")
      .to({}, { duration: 3.4 })
      .to(q("[data-white]"), { xPercent: 100, opacity: 0, duration: 0.5, ease: "power2.in" })
      .to(q("[data-claim]"), { yPercent: 110, duration: 0.4, ease: "power2.in" }, "<")
      .to(q("[data-violet]"), { scaleY: 0, duration: 0.6, ease: "power3.in" }, "-=0.15")
      .to(q("[data-step]"), { scaleX: 0, duration: 0.4, stagger: 0.04, ease: "power2.in" }, "<");
    return t;
  });
  const steps = ["#1C1828", "#262036", "#312946", "#3D3358"];
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden" style={{ background: "#121116" }}>
      <div className="absolute" style={{ left: 140, top: 140, width: 1320, height: 720, background: C.night }}>
        <Surface className="absolute top-0 left-0" style={{ width: 440, height: 720 }} phase={2.1} />
        <div data-violet className="absolute" style={{ left: 440, top: 100, width: 520, height: 520, background: C.violet }}>
          <div className="absolute" style={{ left: 44, bottom: 40, fontFamily: SANS, fontWeight: 600, fontSize: 88, lineHeight: 0.98, letterSpacing: "-0.035em", color: C.paper }}>
            {["Elk formaat.", "Eén merk."].map((line) => (
              <div key={line} className="overflow-hidden" style={{ paddingBottom: 4 }}>
                <div data-claim>{line}</div>
              </div>
            ))}
          </div>
        </div>
        <div data-white className="absolute flex flex-col justify-between" style={{ left: 960, top: 100, width: 300, height: 470, background: C.white, padding: "34px 30px" }}>
          <div style={{ fontFamily: SANS, fontSize: 26, lineHeight: 1.15, letterSpacing: "-0.01em", color: C.ink }}>
            Creator campagnes
            <br />
            voor elk scherm
          </div>
          <div className="flex items-center gap-3" style={{ fontFamily: SANS, fontSize: 22, color: C.ink }}>
            <Wordmark color={C.ink} block style={{ height: 22 }} />
          </div>
        </div>
        {steps.map((color, i) => (
          <div key={color} data-step className="absolute" style={{ left: 440, right: 0, top: 620 + i * 25, height: 25, background: color }} />
        ))}
      </div>
    </div>
  );
}

export const CARDS: CardDef[] = [
  { id: "vraag", title: "Vraagbalk", note: "Een vraag die wordt getypt, voor het blok dat van formaat wisselt.", w: 1200, h: 900, bg: C.ink, Art: QuestionBar },
  { id: "spread", title: "Spread", note: "Een witte pagina schuift over een pagina licht.", w: 1600, h: 1000, bg: C.ink, Art: BrandSpread },
  { id: "editorial", title: "Editorial", note: "Een kolom licht, kleine tekst, en het woordmerk dat openklapt.", w: 1600, h: 1000, bg: C.ink, Art: EditorialGrid },
  { id: "banner", title: "Banner", note: "Licht, violet en wit in drie vlakken, met treden eronder.", w: 1600, h: 1000, bg: "#121116", Art: SplitBanner },
];
