import type { Metadata } from "next";
import { edmirose } from "../../fonts";
import "@/brand-deck-v2/v2.css";

export const metadata: Metadata = {
  title: "Win Win · Brand Presentation V2",
  description: "De merkidentiteit van Win Win, tweede versie.",
  robots: { index: false, follow: false },
};

/** V2 sits inside the V1 layout (viewer, Hanken); it adds Edmirose and its own page styles. */
export default function PresentationV2Layout({ children }: LayoutProps<"/presentatie/v2">) {
  return <div className={`ww-viewer ${edmirose.variable}`}>{children}</div>;
}
