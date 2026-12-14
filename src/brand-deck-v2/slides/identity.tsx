import { BLOCK_SHIFT, WORD, WORD_PATHS } from "@/components/verkenning/woordmerk/word";
import { BLACK, helveticaWord, towardMark, wordPath } from "../letters";
import { box, C, GLIDE, Light, mid, Note, Photo, SNAP, useScene, Wordmark } from "../kit";

export function Cover() {
  const root = useScene((tl) => {
    // Leave the gradient alone through the page transition. The two axes
    // grow in proportion until the first square has formed.
    tl.to(".tile", { scaleX: 84 / 1390, scaleY: 84 / 324, duration: .56, ease: GLIDE }, .64)
      .to(".tile", { scaleX: 1, duration: .85, ease: GLIDE }, 1.38)
      .to(".tile", { scaleY: 1, duration: .78, ease: GLIDE }, 1.5)
      .set(".name", { visibility: "visible" }, 2.29)
      .to(".tile", { clipPath: "inset(0% 50% 0% 50%)", duration: .7, ease: GLIDE }, 2.29)
      .from(".credit", { opacity: 0, y: 18, duration: .7, stagger: .08 }, 2.6);
  }, 3.6);
  return (
    <div ref={root} className="plane" style={{ color: "white" }}>
      <Light />
      <Wordmark className="name" style={{ ...mid(1390, 324), visibility: "hidden" }} />
      <div className="tile" style={{ ...mid(1390, 324), background: "white", transform: "scale(0)", clipPath: "inset(0% 0% 0% 0%)" }} />
      <div className="caption" style={{ position: "absolute", bottom: 60, left: 72, right: 72, display: "flex", justifyContent: "space-between" }}>
        <span className="credit">Win Win Agency</span><span className="credit">Visuele identiteit</span>
      </div>
    </div>
  );
}

export function Idea() {
  const root = useScene((tl) => {
    tl.from(".portrait", { clipPath: "inset(50% 50%)", duration: 1.05, ease: GLIDE })
      .from(".line", { yPercent: 110, duration: .84, stagger: .14 }, .25)
      .from(".answer", { opacity: 0, y: 28, duration: .78 }, 1.15);
  }, 2.4);
  return (
    <div ref={root} className="plane paper">
      <div className="portrait" style={box(1016, 0, 904, 1080)}><Photo name="phone" alt="Creator met haar telefoon boven haar hoofd" /></div>
      <div className="headline" style={{ ...box(64, 69, 942, 510), fontSize: 118 }}>
        {["Het merk wint.", "De creator wint."].map((line) => <div key={line} style={{ overflow: "hidden", padding: "0 0 12px", marginBottom: -12 }}><div className="line">{line}</div></div>)}
      </div>
      <div className="answer" style={{ position: "absolute", left: 72, bottom: 70, fontSize: 44, color: C.violet }}>Tussen de twee staat het werk.</div>
    </div>
  );
}

/** All stages of the drawing share the same vertices, then the original
 * vectors take over at rest, including the small curves inside the W. */
export function Typeform() {
  const root = useScene((tl, el) => {
    const group = el.querySelector("g")!;
    const [left, right] = group.querySelectorAll("path");
    const s = { weight: 0, split: 0, tight: 0, form: 0, span: 630, stretch: 1 };
    const draw = () => {
      const shape = towardMark(helveticaWord(s.weight, 230, s.tight), s.form);
      const shift = (shape.width + 140 * (1 - s.tight)) * s.split;
      const k = s.span / (shape.width + shift);
      group.setAttribute("transform", `translate(${960 - s.span / 2} 540) scale(${k} ${k * s.stretch}) translate(0 ${-WORD.h / 2})`);
      const d = s.form === 1 ? WORD_PATHS.join("") : wordPath(shape);
      left.setAttribute("d", d);
      right.setAttribute("d", d);
      right.setAttribute("transform", `translate(${shift} 0)`);
    };
    tl.eventCallback("onUpdate", draw);
    tl.to(s, { split: 1, span: 1470, duration: .91, ease: GLIDE }, .75)
      .to(s, { stretch: .91, span: 1410, duration: .26, ease: "power2.in" }, 2.08)
      .to(s, { weight: BLACK, stretch: 1.08, span: 1580, duration: .23, ease: "power3.out" }, 2.34)
      .to(s, { stretch: 1, span: 1520, duration: .46 }, 2.57)
      .to(s, { tight: 1, span: 1380, duration: .59, ease: GLIDE }, 3.38)
      .to(s, { stretch: 1.09, duration: .3 }, 3.85)
      .to(s, { form: 1, stretch: 1, duration: .74, ease: GLIDE }, 4.12)
      .from(".legend", { y: 18, opacity: 0, duration: .65 }, 4.6);
  }, 5.5);
  return (
    <div ref={root} className="plane">
      <svg width="1920" height="1080" role="img" aria-label="Van één dunne WIN naar het woordmerk WINWIN">
        <g fill="currentColor"><path /><path /></g>
      </svg>
      <Note><span className="legend" style={{ display: "block" }}>Twee woorden, één naam.</span></Note>
    </div>
  );
}

function Half({ side, width }: { side: "left" | "right"; width: number }) {
  const h = width * WORD.h / WORD.w;
  return (
    <svg className={side} style={box(side === "left" ? 960 - width : 960, 540 - h / 2, width, h)} viewBox={`0 0 ${WORD.w} ${WORD.h}`} fill="currentColor">
      {WORD_PATHS.map(d => <path key={d} d={d} />)}
    </svg>
  );
}

export function Work() {
  const root = useScene((tl) => {
    tl.to(".left", { x: -56, duration: .52, ease: GLIDE }, .38)
      .to(".right", { x: 56, duration: .52, ease: GLIDE }, .38)
      .fromTo(".window", { scaleX: 0, scaleY: 0 }, { scaleX: 75/530, scaleY: 75/684, duration: .52, ease: GLIDE }, .42)
      .to(".left", { x: -312, scale: .8, transformOrigin: "right center", duration: 1, ease: GLIDE }, 1.24)
      .to(".right", { x: 312, scale: .8, transformOrigin: "left center", duration: 1, ease: GLIDE }, 1.24)
      .to(".window", { scale: 1, duration: 1, ease: GLIDE }, 1.28)
      .from(".work", { clipPath: "inset(50% 0% 50% 0%)", duration: .88, ease: GLIDE }, 3.01)
      .from(".key", { y: 18, opacity: 0, duration: .55, stagger: .1 }, 3.22);
  }, 4.2);
  return (
    <div ref={root} className="plane">
      <Half width={690} side="left" /><Half width={690} side="right" />
      <div className="window" style={box(708.5, 198, 530, 684)}><Light /></div>
      <div className="work" style={box(708.5, 198, 530, 684)}><Photo name="friends" /></div>
      {["Het merk", "Het werk", "De creator"].map((item, i) => <div key={item} className="key caption" style={{ ...box([132, 714, 1260][i], 988, 540, 42), textAlign: "center" }}>{item}</div>)}
    </div>
  );
}

const formats = [
  { title: "Post", ratio: "1:1", w: 300, h: 300 },
  { title: "Story", ratio: "9:16", w: 342, h: 608 },
  { title: "Film", ratio: "16:9", w: 688, h: 387 },
  { title: "Feed", ratio: "4:5", w: 380, h: 475 },
];

export function Formats() {
  const root = useScene((tl) => {
    const k = 486 / WORD.w;
    // A single width controls both words and the opening. The letters
    // translate as rigid groups, without any stretch, delay or overshoot.
    const steps = [...formats, { w: 0, h: 0 }];
    steps.forEach((f, i) => {
      const t = .5 + i * 2;
      const reach = f.w ? (f.w / 2 + 61) * k : 0;
      const ease = GLIDE;
      const duration = .86;
      tl.to(".left", { x: -reach, duration, ease }, t)
        .to(".right", { x: reach, duration, ease }, t)
        .to(".block", { scaleX: f.w * k / 540, scaleY: f.h * k / 540, duration, ease }, t);
      if (f.w) {
        tl.to(`.format-${i}`, { color: C.violet, duration: .28 }, t + .28)
          .to(`.format-${i}`, { color: C.ink, duration: .28 }, t + 2.02);
      }
    });
    tl.to({}, { duration: .52 });
  }, 5.85, true);
  return (
    <div className="plane paper" ref={root}>
      <Half side="left" width={486} /><Half side="right" width={486} />
      <div className="block" style={{ ...box(690 + BLOCK_SHIFT * 486 / WORD.w, 270, 540, 540), transform: "scale(0)" }}><Light /></div>
      <Note>Het formaat volgt het kanaal.</Note>
      <div className="caption" style={{ position: "absolute", bottom: 60, right: 72, display: "flex", gap: 48 }}>
        {formats.map((f, i) => <div className={`format-${i}`} key={f.title}>{f.title} &nbsp; {f.ratio}</div>)}
      </div>
    </div>
  );
}

export function Palette() {
  const root = useScene((tl) => {
    tl.from(".sheet", { yPercent: 100, duration: 1, ease: GLIDE, stagger: .11 })
      .from(".swatch", { y: 32, opacity: 0, duration: .7, stagger: .09 }, .78);
  }, 2.5);
  return (
    <div ref={root} className="plane">
      {[
        { name: "Inkt", color: C.ink, text: C.paper, x: 0, y: 0, w: 490, h: 1080 },
        { name: "Papier", color: C.paper, text: C.ink, x: 490, y: 0, w: 490, h: 1080 },
        { name: "Violet", color: C.violet, text: C.paper, x: 980, y: 0, w: 940, h: 1080 },
        { name: "Diep", color: C.deep, text: C.paper, x: 980, y: 810, w: 470, h: 270 },
        { name: "Lila", color: C.lilac, text: C.ink, x: 1450, y: 810, w: 470, h: 270 },
      ].map(({name, color, text, x, y, w, h}) => (
        <div className="sheet" key={color} style={{ ...box(x,y,w,h), background: color, color: text }}>
          <div className="swatch" style={{ position: "absolute", left: 44, bottom: name === "Violet" ? 315 : 45 }}>
            <div className="headline" style={{ fontSize: name === "Violet" ? 150 : 70, marginBottom: 16 }}>{name}</div>
            <div className="caption">{color}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Portal() {
  const root = useScene((tl) => {
    // The white card opens into the ground. The inverse opens into a portrait.
    tl.fromTo(".card", { scale: 0 }, { scaleX: 84 / 1920, scaleY: 84 / 1080, duration: .52, ease: GLIDE }, .58)
      .to(".card", { scaleX: 980 / 1920, duration: .91, ease: GLIDE }, 1.18)
      .to(".card", { scaleY: 356 / 1080, duration: .86, ease: GLIDE }, 1.29)
      .from(".stamp", { clipPath: "inset(0% 50% 0% 50%)", duration: .63, ease: GLIDE }, 2.12)
      .to(".stamp", { clipPath: "inset(0% 50% 0% 50%)", duration: .53, ease: GLIDE }, 3.77)
      .to(".card", { scale: 1, duration: .86, ease: GLIDE }, 4)
      .fromTo(".reverse", { scale: 0 }, { scale: .1, duration: .6, ease: SNAP }, 4.8)
      .to(".reverse", { scaleX: .8, duration: .9, ease: GLIDE }, 5.77)
      .to(".reverse", { scaleY: 1, duration: .93, ease: GLIDE }, 5.68)
      .from(".mat", { clipPath: "inset(50% 0% 50% 0%)", duration: .9, ease: GLIDE }, 6.4)
      .to(".mat", { clipPath: "inset(0% 50% 0% 50%)", duration: .84, ease: GLIDE }, 8.84)
      .to(".reverse", { scaleX: 1920 / 840, scaleY: 1080 / 840, duration: .94, ease: GLIDE }, 9.37)
      .to(".card, .reverse", { opacity: 0, duration: .5 }, 10.31)
      .set(".light-notes span:nth-last-child(-n+2)", { color: C.ink }, 4.55)
      .set(".light-notes span:nth-last-child(-n+2)", { color: C.white }, 9.99)
      .set(".card", { opacity: 1, scale: 0 })
      .set(".reverse", { opacity: 1, scale: 0 });
  }, 3.2, true);
  return (
    <div ref={root} className="plane">
      <Light />
      <div className="card plane paper" />
      <Wordmark className="stamp" color={C.ink} style={mid(812,189)} />
      <div className="reverse" style={mid(840,840)}><Light /></div>
      <div className="mat" style={mid(672,840)}><Photo name="mat" /></div>
      <div className="light-notes micro">
        <span>Win Win Agency</span><span>Licht en beweging</span>
        <span style={{ color: C.white }}>Violet #593CFF</span><span style={{ color: C.white }}>Van vlak naar beeld</span>
      </div>
    </div>
  );
}

export function Close() {
  const root = useScene((tl) => {
    tl.to(".last", { scaleX: .042, duration: 1.16, ease: GLIDE }, .66)
      .to(".last", { scaleY: .0747, duration: 1.05, ease: GLIDE }, .75)
      .to(".last", { x: 17, duration: .52 }, 1.8)
      .from(".left", { x: -980, duration: 1.06, ease: GLIDE }, 1.75)
      .from(".right", { x: 980, duration: 1.06, ease: GLIDE }, 1.75)
      .to(".last", { scale: 0, duration: .45, ease: GLIDE }, 3.34)
      .to(".left, .right", { x: (i) => i ? -70 : 70, duration: .51, ease: GLIDE }, 3.34);
  }, 5);
  return (
    <div className="plane" ref={root}>
      <div className="last plane"><Light /></div>
      <div style={{ transform: "translateX(-70px)" }}><Half side="left" width={684} /></div>
      <div style={{ transform: "translateX(70px)" }}><Half side="right" width={684} /></div>
    </div>
  );
}
