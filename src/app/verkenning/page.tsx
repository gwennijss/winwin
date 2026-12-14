import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Win Win — Verkenning",
};

/**
 * Three explorations after the feedback that Win Win felt too much like a
 * fortune teller: the colour, the wordmark and the mark between the words.
 * Looked at locally; the type page uses typefaces installed on this Mac.
 */
const TRACKS = [
  {
    href: "/verkenning/merk",
    n: "07",
    title: "Het merk, overal",
    text: "Woordmerk, blokje, licht en beweging op 22 toepassingen.",
  },
  {
    href: "/verkenning/woordmerk",
    n: "06",
    title: "Nieuw woordmerk",
    text: "WINWIN tegen elkaar, en het blokje in violet licht.",
  },
  {
    href: "/verkenning/kleur",
    n: "01",
    title: "Kleur",
    text: "Het blok opent de deur naar een violette, grainy wereld die langzaam vloeit.",
  },
  {
    href: "/verkenning/type",
    n: "02",
    title: "Woordmerk",
    text: "WIN WIN in vijftig letters, scherp en zonder ronding.",
  },
  {
    href: "/verkenning/mark",
    n: "03",
    title: "Mark",
    text: "Minder ertussen, of juist veel meer karakter.",
  },
  {
    href: "/verkenning/combinatie",
    n: "04",
    title: "Combinatie",
    text: "De drie samen: weinig in het logo, violet alleen achter de deur.",
  },
  {
    href: "/verkenning/licht",
    n: "05",
    title: "Licht",
    text: "Het blok als een opening vol gekleurd licht, naar Hotline Bling.",
  },
];

export default function VerkenningPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1400px] flex-col gap-12 px-6 pt-28 pb-24 sm:px-10">
      <header className="flex flex-col gap-5">
        <h1 className="max-w-[16ch] text-5xl font-semibold tracking-tight sm:text-7xl">
          Minder waarzegster.
        </h1>
        <p className="max-w-[56ch] text-[rgb(var(--ink)/0.50)]">
          Violet blijft, maar het merk moet meer creative agency worden: cooler,
          meer cultuur. Drie sporen om naast elkaar uit te kiezen.
        </p>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TRACKS.map((track) => (
          <li key={track.href}>
            <Link
              href={track.href}
              className="flex h-full flex-col gap-10 border border-[rgb(var(--ink)/0.12)] p-6 transition-colors hover:border-[rgb(var(--ink)/0.4)]"
            >
              <span className="font-mono text-[11px] text-[rgb(var(--ink)/0.45)]">{track.n}</span>
              <span className="flex flex-col gap-2">
                <span className="text-3xl font-semibold tracking-tight">{track.title}</span>
                <span className="text-[rgb(var(--ink)/0.55)]">{track.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
