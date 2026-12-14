import { box, C, GLIDE, Photo, photos, useScene, type Style } from "../kit";

export function Specimen() {
  const root = useScene((tl) => {
    tl.from(".panel", { yPercent: 100, duration: .96, ease: GLIDE }, .08)
      .from(".sample", { opacity: 0, y: 38, duration: .72, stagger: .13 }, .47);
  }, 2.2);
  return (
    <div className="plane paper" ref={root}>
      <div className="caption" style={box(72,62,860,48)}>Geist Medium &nbsp; / &nbsp; Titels</div>
      <div className="sample headline" style={{ ...box(61,225,1150,480), fontSize: 166 }}>
        De mensen<br />achter het<br />merk.
      </div>
      <div className="panel ink" style={box(1072,0,848,540)}>
        <div className="caption" style={box(54,62,760,48)}>Hanken Grotesk &nbsp; / &nbsp; Tekst en labels</div>
        <div className="sample" style={{ ...box(54,184,747,300), fontSize: 54, fontWeight: 400, lineHeight: 1.09 }}>
          Je volgt een maker voor haar<br />blik op de wereld. Die wil je<br />ook in een campagne zien.
        </div>
      </div>
      <div className="panel violet" style={box(1072,540,848,540)}>
        <div className="caption" style={box(54,49,760,48)}>Edmirose Regular &nbsp; / &nbsp; Statements</div>
        <div className="sample ed-line" style={{ ...box(50,145,780,370), fontSize: 351, lineHeight: 1 }}>WINNING</div>
      </div>
    </div>
  );
}

/** The two layers of the supplied campaign poster are kept in the same
 * proportions in the application and in the small social preview. */
export function MicroPoster() {
  return (
    <div className="plane">
      <Photo name="mat" />
      <Photo name="block" alt="Micro creators. Macro impact. Real people. Real results." style={{ position: "absolute", left: "31.47%", top: "12.92%", width: "37.05%", height: "74.1%", objectFit: "fill" }} />
    </div>
  );
}

export function WinningPoster() {
  return (
    <div className="plane" style={{ background: "white" }}>
      <div style={{ position: "absolute", left: "9%", top: "8.18%", width: "82%", height: "48.1%" }}><Photo name="phone" /></div>
      <Photo name="winning" alt="Winning" style={{ position: "absolute", left: "9%", top: "56.2%", width: "82%", height: "34.6%", objectFit: "fill" }} />
    </div>
  );
}

function Pair({ left, right, width, leftWidth = width, height }: {
  left: React.ReactNode; right: React.ReactNode; width: number; leftWidth?: number; height: number;
}) {
  const root = useScene((tl) => {
    tl.from(".print", { clipPath: "inset(0% 0% 100% 0%)", duration: 1.04, ease: GLIDE, stagger: .14 }, .08);
  }, 1.6);
  const x = (1920 - width - leftWidth - 20) / 2;
  const paper = (left: number, w: number): Style => ({...box(left, (1080-height)/2, w, height), overflow: "hidden"});
  return <div ref={root} className="plane" style={{ background: "#202022" }}>
    <div className="print" style={paper(x, leftWidth)}>{left}</div>
    <div className="print" style={paper(x + leftWidth + 20, width)}>{right}</div>
  </div>;
}

export function LetterBlock() {
  return <Pair width={784} height={980} left={<Photo name="face" alt="Winwin Agency" />} right={<MicroPoster />} />;
}

export function Posters() {
  return <Pair width={758} leftWidth={724} height={980} left={<WinningPoster />} right={
    // The original sky shows through the cutout for the Figma UI badge.
    <svg width="100%" height="100%" viewBox="759 15 759 983" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Micro Markets">
      <image href={photos.marketsBackground} x="757.5" y="13" width="762" height="986" />
      <image href={photos.posters} width="1526" height="1010"
        style={{ clipPath: "polygon(0 0, 1418px 0, 1418px 85px, 100% 85px, 100% 100%, 0 100%)" }} />
    </svg>
  } />;
}

export function Screen() {
  return <div className="plane centered" style={{ background: C.ink }}>
    <Photo name="screen" alt="Portretten in de gerasterde letters van WINWIN" style={{ width: 1620, height: 1080 }} />
  </div>;
}
