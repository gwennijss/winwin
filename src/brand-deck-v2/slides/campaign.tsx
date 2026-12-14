import { useContext, useEffect, useRef } from "react";
import { PausedContext, useStill } from "@/deck/motion";
import { box, C, GLIDE, Note, Photo, photos, Type, useScene, Wordmark } from "../kit";
import { Caption, writeCaption } from "./content";

const shots = [
  { start: 13.86, end: 15.99, poster: "film" },
  { start: .04, end: 2.61, poster: "case" },
  { start: 7.84, end: 9.12, poster: "pour" },
] as const;

/** The three edits use the same local master. Keep the matching still
 * behind the video until its first frame has actually been decoded. */
function Film({ index }: { index: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const still = useStill();
  const paused = useContext(PausedContext);
  const { start, end, poster } = shots[index];
  useEffect(() => {
    const video = ref.current;
    if (!video || paused || still) return;
    let frame = 0;
    let cancelled = false;
    const advance = () => {
      if (cancelled) return;
      if (video.currentTime >= end) video.currentTime = start;
      if (video.readyState >= 2 && video.currentTime >= start) video.style.opacity = "1";
      frame = requestAnimationFrame(advance);
    };
    void video.play().then(advance).catch(() => undefined);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      video.pause();
    };
  }, [paused, still, start, end]);
  return <div className="plane" style={{ transform: "scale(1.19)" }}>
    <Photo name={poster} />
    {!still && <video ref={ref} muted playsInline src={`/media/stats.mp4#t=${start}`} poster={photos[poster]}
      style={{ ...box(0,0,486,864), opacity: 0, objectFit: "cover" }} />}
  </div>;
}

function Results() {
  return <div className="totals" style={box(27,612,432,134)}>
    {[
      ["4,1M","weergaven","12","creators"],
      ["74%","uitgekeken","+38%","bereik"],
    ].map(([value,label,next,second],i) =>
      <div key={label} className={i ? "paper second" : "violet first"} style={{ ...box(i ? 246 : 0,0,i ? 186 : 246,134), overflow: "hidden" }}>
        <div className="roll">
          {[[value,label],[next,second]].map(([figure,caption]) => (
            <div key={caption} style={{ height: 134, padding: "14px 15px" }}>
              <div className="headline" style={{ fontSize: 66 }}>{figure}</div>
              <div style={{ fontSize: 22, marginTop: 10 }}>{caption}</div>
            </div>
          ))}
        </div>
      </div>)}
  </div>;
}

export function Campaign() {
  const root = useScene((tl) => {
    tl.from(".reel", { clipPath: "inset(47% 44%)", duration: .83, ease: GLIDE, stagger: .11 }, .1)
      .from(".name-plate", { clipPath: "inset(50% 50%)", duration: .8, ease: GLIDE }, .92)
      .from(".brand", { yPercent: 120, duration: .68, ease: GLIDE }, 1.45)
      .from(".story-copy", { clipPath: "inset(0% 0% 100% 0%)", duration: .8, ease: GLIDE }, 2.03)
      .from(".totals", { clipPath: "inset(0% 100% 0% 0%)", duration: .84, ease: GLIDE }, 2.12)
      .from(".roll", { y: 138, duration: .53, stagger: .07 }, 2.7)
      .to(".first", { width: 176, duration: .7, ease: GLIDE }, 5.2)
      .to(".second", { x: -70, width: 256, duration: .7, ease: GLIDE }, 5.2)
      .to(".roll", { y: -134, duration: .63, stagger: .04, ease: GLIDE }, 5.2)
      .to(".first", { width: 246, duration: .7, ease: GLIDE }, 8.08)
      .to(".second", { x: 0, width: 186, duration: .7, ease: GLIDE }, 8.08)
      .to(".roll", { y: 0, duration: .63, stagger: .04, ease: GLIDE }, 8.08);
    writeCaption(tl, .95);
  }, 3.9);
  return (
    <div ref={root} className="plane">
      {["Opening", "Verhaal", "Resultaat"].map((item,i) => <div key={item}>
        <div className="reel plane" style={box(177 + 540*i, 65, 486, 864)}>
          <Film index={i} />
          {i === 0 && <div className="name-plate violet" style={{ ...box(27,540,432,206), padding: 14, overflow: "hidden" }}>
            <Type className="brand" w={404} h={178}>DE KUYPER</Type>
          </div>}
          {i === 1 && <div style={{ position: "absolute", bottom: 118, left: 27, display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
            <Caption size={25} text="De Kuyper" />
            <div className="story-copy ink" style={{ width: 399, lineHeight: 1.12, padding: "20px 21px", fontSize: 34, letterSpacing: "-.05em" }}>
              Hoe serveer jij een<br />Passionfruit Martini?
            </div>
          </div>}
          {i === 2 && <>
            <Caption size={25} text="De Kuyper" style={{ position: "absolute", top: 94, left: 27 }} />
            <Results />
          </>}
          <Wordmark color={C.white} style={{ width: 103, position: "absolute", bottom: 44, right: 27 }} />
        </div>
        <Note style={{ left: 177+540*i, bottom: 87 }}>{item}</Note>
      </div>)}
      <Note style={{ left: 1257, bottom: 43, color: C.lilac, fontSize: 21 }}>Fictieve cijfers ter illustratie</Note>
    </div>
  );
}
