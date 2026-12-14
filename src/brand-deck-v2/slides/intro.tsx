import { box, GLIDE, Photo, useScene } from "../kit";

export function Intro() {
  const root = useScene((tl) => {
    tl.from(".contact", { clipPath: "inset(0% 50%)", duration: 1.05, ease: GLIDE }, .16)
      .from(".title", { yPercent: 110, duration: .84, stagger: .09, ease: GLIDE }, .42)
      .from(".folio", { opacity: 0, duration: .47 }, 1.04);
  }, 2);
  return (
    <div ref={root} className="plane">
      <div className="folio caption" style={{ ...box(72, 60, 1776, 40), display: "flex", justifyContent: "space-between" }}>
        <span>Win Win Agency</span><span>December 2026</span>
      </div>
      <div className="contact" style={box(1136, 184, 712, 827)}>
        <Photo name="beauty" alt="Een creator brengt lipgloss aan" style={{ filter: "grayscale(1)" }} />
      </div>
      <div className="headline" style={{ position: "absolute", bottom: 56, left: 54, fontSize: 248, lineHeight: .91 }}>
        {["Visuele", "identiteit"].map(text => <div key={text} style={{ overflow: "hidden", paddingBottom: 9, marginBottom: -9 }}>
          <div className="title">{text}</div>
        </div>)}
      </div>
    </div>
  );
}

export function Recap() {
  const root = useScene((tl) => {
    tl.from(".rule", { scaleX: 0, transformOrigin: "left", duration: .82, ease: GLIDE }, .12)
      .from(".piece", { y: 30, opacity: 0, stagger: .16, duration: .71 }, .34);
  }, 2.3);
  return (
    <div className="plane paper" ref={root}>
      <div className="caption" style={box(72,62,750,44)}>Terugblik</div>
      <div className="piece headline" style={{ ...box(60,160,1810,475), fontSize: 173 }}>
        De naam voorop.<br />Alle ruimte voor het werk.
      </div>
      <div className="rule" style={{ ...box(72,734,1776,2), background: "currentColor" }} />
      {[
        ["Het idee blijft", <>Het merk en de creator winnen<br />allebei bij een goede campagne.</>],
        ["De naam krijgt gewicht", <>De letters worden zwaarder<br />en staan dichter op elkaar.</>],
        ["Het vlak blijft bewegen", <>Het vlak tussen de woorden past<br />zich aan elke foto of video aan.</>],
      ].map(([title, copy], i) => <div key={i} className="piece" style={box(72 + i * 602, 780, 577, 226)}>
        <div className="headline" style={{ fontSize: 43, letterSpacing: "-.05em" }}>{title}</div>
        <div style={{ marginTop: 26, fontSize: 32, fontWeight: 400, lineHeight: 1.22 }}>{copy}</div>
      </div>)}
    </div>
  );
}
