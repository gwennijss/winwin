import { box, GLIDE, Label, Light, Photo, useScene, Wordmark, type Style } from "../kit";
import { PostStrip } from "./social";

function Avatar({ style }: { style: Style }) {
  return <div className="ink" style={style}><Light style={{ inset: "26%" }} /></div>;
}

export function Network() {
  const root = useScene((tl) => {
    tl.from(".profile, .post", { opacity: 0, y: 50, duration: .75, stagger: .16 }, .1)
      .from(".banner", { clipPath: "inset(43% 48%)", duration: 1.04, ease: GLIDE }, .48)
      .from(".wordmark", { clipPath: "inset(0% 50% 0% 50%)", duration: .79, ease: GLIDE }, 1.4)
      .from(".image", { clipPath: "inset(47% 47%)", duration: .81, ease: GLIDE }, 1.1)
      .from(".title-block", { scaleX: 0, transformOrigin: "left", duration: .72, ease: GLIDE }, 1.93)
      .from(".title-block svg", { yPercent: 105, duration: .64, stagger: .09 }, 2.51);
  }, 3.8);
  const card = { background: "white", borderRadius: 15, overflow: "hidden", border: "1px solid #d5d4d0", boxShadow: "0 12px 26px #4643380d" };
  return (
    <div className="plane social-ui" style={{ background: "#efeeeb" }} ref={root}>
      <div className="profile" style={{ ...box(92,190,1030,698), ...card }}>
        <div className="banner centered" style={{ position: "relative", height: 260 }}>
          <Light /><Wordmark className="wordmark" color="white" style={{ position: "relative", width: 450 }} />
        </div>
        <Avatar style={{ ...box(40,168,173,173), border: "5px solid white" }} />
        <div style={{ padding: "104px 42px 0", fontSize: 24, letterSpacing: "-.02em" }}>
          <strong style={{ fontSize: 42, letterSpacing: "-.04em" }}>Win Win Agency</strong>
          <div style={{ marginTop: 13 }}>Micro creators. Macro impact. Real people. Real results.</div>
          <div style={{ marginTop: 15, fontSize: 21, color: "#686868" }}>Influencer marketing</div>
          <div className="flex" style={{ marginTop: 31, gap: 13, color: "#0a66c2", fontWeight: 600, fontSize: 21 }}>
            <div style={{ background: "#0a66c2", color: "white", padding: "12px 28px", borderRadius: 35 }}>+ Volgen</div>
            <div style={{ border: "2px solid", padding: "10px 24px", borderRadius: 35 }}>Website bezoeken ↗</div>
          </div>
        </div>
        <div className="flex" style={{ position: "absolute", bottom: 0, width: "100%", height: 68, padding: "0 40px", gap: 41, fontWeight: 600, fontSize: 21, borderTop: "1px solid #ddd" }}>
          {["Home","Info","Bijdragen","Vacatures","Personen"].map((item,i) => <span key={item} style={{ padding: "23px 4px", borderBottom: i ? "" : "4px solid", color: i ? "#666" : "#057642" }}>{item}</span>)}
        </div>
      </div>
      <div className="post" style={{ ...box(1180, 108, 648, 864), ...card }}>
        <Avatar style={box(24,22,58,58)} />
        <div style={{ padding: "28px 25px 0 98px", fontSize: 21 }}><b>Win Win Agency</b><span style={{ float: "right", color: "#0a66c2" }}>+ Volgen</span><div style={{ marginTop: 4, color: "#606060", fontSize: 16 }}>Influencer marketing</div></div>
        <div style={{ ...box(25,111,580,80), fontSize: 22, lineHeight: 1.24 }}>Je kent de campagne. Tijd om de mensen<br />achter de camera te leren kennen.</div>
        <div className="image" style={box(0,193,648,598)}>
          <Photo name="phone" />
          <Label className="title-block" w={250} h={170} lines={["REAL","PEOPLE"]} style={box(24,403,250,170)} />
          <Wordmark color="white" style={{ ...box(476,540,146,34) }} />
        </div>
        <div className="flex justify-around" style={{ ...box(0,814,648,35), color: "#636363", fontSize: 18, fontWeight: 600 }}>
          <span>Interessant</span><span>Reageren</span><span>Reposten</span><span>Verzenden</span>
        </div>
      </div>
      <div style={{ ...box(92,947,500,40), fontSize: 26, fontWeight: 600 }}>LinkedIn</div>
    </div>
  );
}

export function Book() {
  const root = useScene((tl) => {
    tl.to(".strip", { x: -380, ease: GLIDE, duration: 1.26 }, 2)
      .to(".strip", { x: 0, ease: GLIDE, duration: 1.26 }, 6);
  }, 1);
  return (
    <div ref={root} className="plane" style={{ background: "#000" }}>
      <Photo name="book" alt="Woordmerk in blinddruk op de omslag" style={box(0,0,810,1080)} />
      <div className="plane" style={box(810,0,1110,1080)}><PostStrip /></div>
    </div>
  );
}
