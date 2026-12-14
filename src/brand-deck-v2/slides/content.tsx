import { box, C, GLIDE, Label, Light, Note, Photo, Sign, useScene, Wordmark, type Style } from "../kit";

/** Start at the leading edge and keep the type at its native size as
 * the adjacent panel grows. Set size once to scale the whole lockup. */
export function Caption({ text, size, style, dark = false }: { text: string; size: number; style?: Style; dark?: boolean }) {
  return (
    <div className="ww-caption" style={{ display: "inline-flex", position: "relative", whiteSpace: "nowrap", lineHeight: 1, fontSize: size, height: "1.84em", ...style }}>
      <div className="seed" style={{ width: "1.84em", position: "relative", flexShrink: 0 }}><Light /></div>
      <div className={`ribbon ${dark ? "ink" : "paper"}`} style={{ padding: "0 .51em", flex: "1 0 auto", overflow: "hidden", display: "flex", alignItems: "center" }}>
        <div className="copy" style={{ letterSpacing: "-.04em", fontWeight: 600, paddingBottom: ".04em" }}>{text}</div>
      </div>
    </div>
  );
}

export function writeCaption(tl: gsap.core.Timeline, at: number) {
  tl.from(".seed", { scale: 0, duration: .42, ease: GLIDE, stagger: .13 }, at)
    .from(".ribbon", { clipPath: "inset(0% 100% 0% 0%)", duration: .65, ease: GLIDE, stagger: .13 }, at + .3)
    .from(".copy", { yPercent: 190, duration: .56, ease: "power3.out", stagger: .13 }, at + .76);
}

function writeLabel(tl: gsap.core.Timeline, at: number) {
  tl.from(".mini", { clipPath: "inset(0% 100% 0% 0%)", duration: .61, stagger: .13, ease: GLIDE }, at)
    .from(".mini svg", { yPercent: 110, duration: .6, stagger: .065, ease: GLIDE }, at + .43);
}

export function Labels() {
  const root = useScene((tl) => {
    writeLabel(tl, .28);
    writeCaption(tl, .77);
    tl.from(".legend", { opacity: 0, y: 18, duration: .52, stagger: .16 }, 1.65);
  }, 3.1);
  return (
    <div ref={root} className="plane">
      <div className="headline" style={{ ...box(67,56,1200,155), fontSize: 91 }}>Twee soorten labels</div>
      <div className="centered" style={box(72,200,864,610)}>
        <Label className="mini" lines={["CREATORS"]} w={688} h={260} pad={16} />
      </div>
      <div className="centered" style={box(984,200,864,610)}>
        <Caption text="Creators" size={97} />
      </div>
      {[
        ["Edmirose", "Voor een naam of rubriek die opvalt."],
        ["Hanken Grotesk", "Voor extra informatie bij de foto of video."],
      ].map(([font, description], i) => <div key={font} className="legend" style={{ ...box(72+912*i,829,864,186), borderTop: "1px solid #ffffff50", paddingTop: 32 }}>
        <div className="micro" style={{ color: C.lilac }}>{font}</div>
        <div style={{ fontSize: 38, marginTop: 20 }}>{description}</div>
      </div>)}
    </div>
  );
}

export function OnImage() {
  const root = useScene((tl) => {
    tl.from(".frame", { clipPath: "inset(48% 48%)", duration: .8, stagger: .1, ease: GLIDE }, .1);
    writeLabel(tl, .76);
    writeCaption(tl, 1.14);
    tl.from(".info", { clipPath: "inset(0% 0% 100% 0%)", duration: .76, ease: GLIDE }, 2.12);
  }, 3.38);
  return (
    <div className="plane paper" ref={root}>
      <div className="headline" style={{ ...box(67,51,1400,140), fontSize: 86 }}>Labels op beeld</div>
      {(["studio","ice","camera"] as const).map((name,i) => <div key={name}>
        <div className="frame" style={box(72+i*600,202,576,720)}>
          <Photo name={name} />
          <div style={{ position: "absolute", top: i === 2 ? undefined : 32, left: 32, bottom: i === 2 ? 32 : undefined, display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
            {i === 2 ? <Caption size={32} text="Achter de schermen" /> :
              <Label className="mini" lines={[i ? "FOOD" : "SPORT"]} w={i ? 210 : 245} h={110} pad={7} />}
            {i === 1 && <Caption size={32} text="Creators" dark style={{ width: 210 }} />}
            {i === 2 && <div className="info ink" style={{ padding: "24px 28px", fontSize: 34, width: 467 }}>Hoe maak je van je eerste<br />idee een goede reel?</div>}
          </div>
          {i === 0 && <div className="plane" style={{ background: "linear-gradient(transparent 76%, #10091866)" }} />}
          <Wordmark color="white" style={{ position: "absolute", width: 112, right: 32, ...i === 2 ? { top: 34 } : { bottom: 32 } }} />
        </div>
        <Note style={{ left: 72+i*600, bottom: 75 }}>{["Sector", "Sector en dienst", "Label met tekstvlak"][i]}</Note>
      </div>)}
    </div>
  );
}

export function Templates() {
  const root = useScene((tl) => {
    tl.from(".art", { scale: .08, opacity: 0, ease: GLIDE, duration: .91, stagger: .15 }, .1)
      .from(".change", { clipPath: "inset(100% 0% 0% 0%)", ease: GLIDE, duration: .88, stagger: .13 }, 3.8)
      .to(".change", { clipPath: "inset(0% 0% 100% 0%)", ease: GLIDE, duration: .88, stagger: .13 }, 6.88)
      .to(".art", { scale: .08, opacity: 0, ease: GLIDE, duration: .74, stagger: .11 }, 9.36);
    writeLabel(tl, .95);
  }, 5.7, true);
  return (
    <div ref={root} className="plane paper">
      <div className="headline" style={{ ...box(66, 59, 1720, 180), fontSize: 102 }}>Eén beeld, drie formaten.</div>
      {[[72,260,378,672],[500,342,472,590],[1022,467,826,465]].map(([x,y,w,h],i) => (
        <div key={w}>
          <div className="art plane" style={box(x,y,w,h)}>
            <Photo name="portrait" position="50% 28%" />
            <div className="change plane"><Photo name="phone" /></div>
            <Label className="mini" lines={i === 2 ? ["REAL PEOPLE"] : ["REAL","PEOPLE"]}
              w={i === 2 ? 300 : 147} h={i === 2 ? 88 : 118} pad={6} gap={2}
              style={{ position: "absolute", bottom: 20, left: 20 }} />
            <Sign width={92} style={{ right: 22, bottom: 24, color: C.white }} />
          </div>
          <Note style={{ left: x, bottom: 75 }}>{["Story   9:16", "Post   4:5", "Banner   16:9"][i]}</Note>
        </div>
      ))}
    </div>
  );
}
