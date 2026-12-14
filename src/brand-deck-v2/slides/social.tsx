import { useId, type ReactNode } from "react";
import { WORD, WORD_PATHS } from "@/components/verkenning/woordmerk/word";
import { Comment, GridIcon, Heart, Menu, ReelsIcon, Save, Send, TaggedIcon } from "../icons";
import { box, C, GLIDE, Grain, Label, Light, Note, Photo, photos, Sign, SNAP, Type, useScene, Wordmark, type Style } from "../kit";
import { MicroPoster, WinningPoster } from "./editorial";

function ThroughTheLetters() {
  const id = useId();
  return (
    <svg className="plane" width="486" height="864" viewBox="0 0 486 864">
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="486" height="864" fill="white">
          <g className="zoom" style={{ transformOrigin: "243px 432px" }}>
            {[0, 1].map(i => <g key={i} transform={`translate(18 ${62 + i * 376}) scale(${450 / WORD.w} ${364 / WORD.h})`}>
              {WORD_PATHS.map(d => <path key={d} d={d} />)}
            </g>)}
          </g>
          <rect className="aperture" x={0} y={0} width={486} height={864} style={{ transformOrigin: "center" }} />
        </mask>
      </defs>
      <image href={photos.mat} width={486} height={864} preserveAspectRatio="xMidYMid slice" mask={`url(#${id})`} />
    </svg>
  );
}

export function Stories() {
  const root = useScene((tl) => {
    tl.fromTo(".reveal", { scaleX: .12, scaleY: .0675 }, { scaleX: 1, duration: .78, ease: GLIDE }, .52)
      .to(".reveal", { scaleY: 1, duration: .88, ease: GLIDE }, .42)
      .from(".portrait", { clipPath: "inset(0% 50% 0% 50%)", duration: .8, ease: GLIDE }, 1.07)
      .from(".tag", { scale: 0, duration: .68, ease: SNAP }, 1.96)
      .fromTo(".aperture", { scale: 0 }, { scale: 1, duration: .78, ease: GLIDE }, 3.82)
      .to(".zoom", { scale: 2.8, duration: 1, ease: GLIDE }, 3.71)
      .from(".end-mark", { clipPath: "inset(0% 50% 0% 50%)", duration: .64, ease: GLIDE }, 4.47)
      .to(".portrait,.tag", { clipPath: "inset(50% 0% 50% 0%)", duration: .73, ease: GLIDE }, 5.46)
      .to(".reveal", { scaleX: .12, scaleY: .0675, duration: .78, ease: GLIDE }, 6.06)
      .to(".end-mark", { opacity: 0, duration: .28 }, 5.95)
      .to(".zoom", { scale: 1, duration: .8, ease: GLIDE }, 6.25)
      .to(".aperture", { scale: 0, duration: .79, ease: GLIDE }, 6.2);
  }, 3, true);
  return (
    <div ref={root} className="plane paper">
      <div className="ink plane" style={box(438, 80, 486, 864)}>
        <div className="reveal plane"><Light /></div>
        <div className="portrait plane"><Photo name="phone" /></div>
        <Wordmark className="tag" style={box(103,708,280,65)} />
      </div>
      <div className="violet plane" style={box(996, 80, 486, 864)}>
        <ThroughTheLetters />
        <Wordmark className="end-mark" color={C.white} style={box(48,387,390,90)} />
        <Grain />
      </div>
      {["Portret","Signatuur"].map((item,i) => <Note key={item} style={{ left: 438 + i * 558, bottom: 76 }}>{item}</Note>)}
    </div>
  );
}

export function Phone({ children, style }: { children: ReactNode; style: Style }) {
  return (
    <div style={{ background: "#080709", borderRadius: 75, padding: 14, boxShadow: "0 0 0 2px #504f50, 0 0 0 4px #17171a, 0 0 0 6px #9a999a, 8px 14px 14px #0002, 20px 46px 80px #0004", ...style }}>
      <div className="social-ui" style={{ overflow: "hidden", borderRadius: 62, height: "100%", position: "relative", background: "#fff" }}>
        {children}
        <div style={{ ...box(166, 15, 154, 42), borderRadius: 30, background: "#080709" }} />
      </div>
    </div>
  );
}

function Avatar({ size }: { size: number }) {
  return (
    <div className="centered ink" style={{ width: size, height: size, borderRadius: "50%", flexShrink: 0 }}>
      <Wordmark style={{ width: "79%" }} />
    </div>
  );
}

/** The focus window lines up with the portrait in all three placements.
 * Only its mask opens, so the eyes stay still during the reveal. */
function InFocus() {
  const crop = { ...box(-122, -18, 610, 814), maxWidth: "none" };
  return (
    <div className="plane">
      <Photo name="focus" alt="Portret met zonnebril" style={{ ...crop, filter: "grayscale(1) contrast(1.16)" }} />
      <div className="focus-window plane" style={{ clipPath: "inset(117px 59px 337px 76px)" }}>
        <Photo name="focus" style={{ ...crop, filter: "grayscale(1) contrast(1.4)" }} />
        <div className="plane" style={{ background: "linear-gradient(112deg, #ab95ff, #5c36ff 69%, #805aff)", mixBlendMode: "multiply" }} />
      </div>
      <svg className="finders" style={box(68,109,361,162)} viewBox="0 0 361 162" fill="none" stroke="white" strokeWidth="2" aria-hidden>
        <path d="M0 16V0H16M345 0H361V16M361 146V162H345M16 162H0V146" />
      </svg>
      <div className="plane" style={{ background: "linear-gradient(transparent 48%, #05040770 68%, #05040796 100%)" }} />
      <Wordmark color={C.ink} style={box(19,20,105,24)} />
      <Type className="focus-title" w={448} h={184} style={{ ...box(16,400,448,184), color: C.white }}>IN FOCUS</Type>
      <Grain opacity={.52} />
    </div>
  );
}

const grid = ["call", "focus", "social", "food", "face", "winning", "agency", "micro", "studio", "reader", "camera", "ice"] as const;
type Artwork = (typeof grid)[number];

/** Single 4:5 master per post, shared by the wall, the feed and the strip. */
function Artwork({ name, width = 480 }: { name: Artwork; width?: number }) {
  return (
    <div className="ink" style={{ ...box(0,0,480,600), transformOrigin: "0 0", transform: `scale(${width/480})`, overflow: "hidden" }}>
      {name === "call" ? <>
        <Photo name="ice" />
        <Label w={230} h={176} lines={["OPEN", "CALL"]} style={box(20,399,230,176)} />
        <Sign width={103} style={{ right: 20, bottom: 25 }} />
      </> : name === "focus" ? <InFocus /> : name === "social" ? <div className="plane violet">
        <Type w={446} h={265} style={box(17,17,446,265)}>REAL</Type>
        <Type w={446} h={265} style={box(17,318,446,265)}>PEOPLE</Type>
        <Photo name="friends" style={{ ...box(111,210,258,188), transform: "rotate(-9deg)", boxShadow: "0 5px 14px #120e2440" }} />
      </div> : name === "food" ? <>
        <Photo name="pasta" />
        <Wordmark color="white" style={box(26,42,428,100)} />
      </> : name === "agency" ? <div className="plane centered">
        <Light /><Wordmark style={{ position: "relative", width: 381 }} />
      </div> : name === "micro" ? <MicroPoster />
        : name === "winning" ? <WinningPoster /> : <Photo name={name} />}
    </div>
  );
}

export function Posts() {
  const root = useScene((tl) => {
    tl.from(".post", { clipPath: "inset(0% 50%)", duration: 1, ease: GLIDE, stagger: .16 }, .08)
      .from(".focus-window", { clipPath: "inset(190px 231px 410px 249px)", duration: .88, ease: GLIDE }, .99)
      .from(".finders", { opacity: 0, duration: .32 }, 1.65)
      .from(".focus-title", { clipPath: "inset(100% 0% 0% 0%)", duration: .77, ease: GLIDE }, 1.26)
      .from(".post .violet svg", { clipPath: "inset(100% 0% 0% 0%)", duration: .69, stagger: .09, ease: GLIDE }, 1.02);
  }, 2.5);
  return <div className="plane" ref={root} style={{ background: "#1d1c20" }}>
    {grid.slice(0,3).map((name,i) => <div key={name}>
      <div className="post" style={box(72+600*i,155,576,720)}><Artwork name={name} width={576} /></div>
      <Note style={{ left: 72+600*i, bottom: 130 }}>{["Oproep", "Portretserie", "Statement"][i]}</Note>
    </div>)}
  </div>;
}

export function Feed() {
  const root = useScene((tl) => {
    tl.from(".device", { y: 150, opacity: 0, duration: 1, ease: GLIDE }, .1)
      .from(".tile", { y: 32, opacity: 0, stagger: .06, duration: .62 }, .42)
      .to(".stream", { y: -143, ease: GLIDE, duration: 1.3 }, 3.2)
      .to(".stream", { y: 0, ease: GLIDE, duration: 1.21 }, 6.35);
  }, 2.3);
  return (
    <div ref={root} className="plane paper">
      <Light style={box(0,0,960,1080)} />
      <div className="device">
        <Phone style={{ ...box(223, 64, 514, 1050), transform: "rotate(-6deg)" }}>
          <div className="flex items-center" style={{ height: 63, padding: "0 37px", justifyContent: "space-between", fontSize: 18, fontWeight: 700 }}>
            <span>9:41</span><svg width={73} height={20} viewBox="0 0 73 20"><path d="M1 17V13H5V17ZM7 17V10H11V17ZM13 17V7H17V17ZM19 17V4H23V17ZM27 7Q36 -1 45 7L36 17Z" /><rect x={49} y={5} width={22} height={12} rx={3} /></svg>
          </div>
          <div className="flex items-center" style={{ height: 62, padding: "0 21px", fontWeight: 700, fontSize: 24 }}>
            winwin.agency <Menu style={{ marginLeft: "auto" }} />
          </div>
          <div style={{ position: "relative", overflow: "hidden", height: 890 }}>
            <div className="stream">
              <div className="flex items-center" style={{ padding: "12px 23px 22px", gap: 22 }}>
                <Avatar size={96} />
                <div style={{ lineHeight: 1.35, fontSize: 18 }}><b>Win Win Agency</b><br />Micro creators. Macro impact.<br />Real people. Real results.</div>
              </div>
              <div className="flex items-center justify-around" style={{ height: 57 }}><GridIcon size={28} /><ReelsIcon size={28} /><TaggedIcon size={28} /></div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 160px)", gap: 3 }}>
                {grid.map((name) => <div key={name} style={{ position: "relative", height: 200 }}><Artwork name={name} width={160} /></div>)}
              </div>
            </div>
          </div>
        </Phone>
      </div>
      <div style={{ ...box(960,0,960,1080), display: "grid", gridTemplateColumns: "repeat(3, 288px)", gridTemplateRows: "repeat(3,360px)", justifyContent: "center", background: "#fff" }}>
        {grid.slice(0,9).map((name) => <div key={name} className="tile" style={{ position: "relative" }}><Artwork name={name} width={288} /></div>)}
      </div>
    </div>
  );
}

export function PostStrip() {
  const width = 342;
  return <div className="strip" style={{ position: "absolute", left: -186, top: 276, display: "flex", gap: 38 }}>
    {(["food","focus","social","call","winning","agency"] as const).map(name =>
      <div key={name} className="social-ui" style={{ width, background: C.white, borderRadius: 13, overflow: "hidden" }}>
        <div className="flex items-center" style={{ height: 47, gap: 8, padding: "0 12px", fontSize: 13 }}>
          <Avatar size={27} /><strong>winwin.agency</strong><Menu size={19} style={{ marginLeft: "auto" }} />
        </div>
        <div style={{ position: "relative", height: width*1.25 }}><Artwork name={name} width={width} /></div>
        <div className="flex items-center" style={{ height: 51, padding: "0 12px", gap: 10 }}>
          <Heart size={23} /><Comment size={23} /><Send size={23} /><Save size={23} style={{ marginLeft: "auto" }} />
        </div>
      </div>)}
  </div>;
}
