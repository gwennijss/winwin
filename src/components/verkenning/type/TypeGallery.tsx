"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FACES, GROUPS } from "./fonts";
import {
  aspect,
  currentSpec,
  sharpSpec,
  typeset,
  Wordmark,
  type Spec,
} from "./Wordmark";

type Entry = {
  /** Two digits, so that "nummer 23" means one wordmark. */
  n: string;
  family: string;
  weight: string;
  section: string;
  spec: Spec;
};

/** How the wordmarks are sized against each other. */
type Mode = "hoogte" | "breedte";

/** Share of a card's width the widest wordmark may take. */
const FILL = 0.84;

const pad = (i: number) => String(i).padStart(2, "0");

/** Loads every installed face and lays out its wordmark; drops the ones that are not there. */
function useFaces() {
  const [result, setResult] = useState<{ entries: Entry[]; missing: string[] } | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.allSettled(
      FACES.map(async (face, i) => {
        const family = `ww-type-${i}`;
        // Installed fonts first; browsers that keep those to themselves get the file from the font route.
        const loaded = await new FontFace(
          family,
          `local("${face.ps}"), url("/verkenning/type/font/${encodeURIComponent(face.ps)}")`,
        ).load();
        document.fonts.add(loaded);
        return family;
      }),
    ).then((settled) => {
      if (cancelled) return;
      const entries: Entry[] = [];
      const missing: string[] = [];
      settled.forEach((s, i) => {
        const face = FACES[i];
        if (s.status === "fulfilled") {
          entries.push({
            n: pad(i + 1),
            family: face.family,
            weight: face.weight,
            section: face.group,
            spec: typeset(s.value),
          });
        } else {
          missing.push(`${face.family} ${face.weight} (${face.ps})`);
        }
      });
      setResult({ entries, missing });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return result;
}

/** The size of an element, kept up to date. */
function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      setSize({ w: entry.contentRect.width, h: entry.contentRect.height });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, size] as const;
}

function Card({
  entry,
  mode,
  capShare,
  onOpen,
}: {
  entry: Entry;
  mode: Mode;
  /** Cap height as a share of the card width, when all are equally tall. */
  capShare: number;
  onOpen: () => void;
}) {
  const [ref, box] = useSize<HTMLDivElement>();
  const capPx =
    mode === "hoogte"
      ? Math.min(capShare * box.w, box.h * 0.5)
      : Math.min((FILL * box.w) / aspect(entry.spec), box.h * 0.5);

  return (
    <button
      type="button"
      onClick={onOpen}
      data-n={entry.n}
      className="group relative flex aspect-[2.1/1] cursor-zoom-in flex-col bg-black text-left text-white transition-colors hover:bg-[#0b0b0b]"
    >
      <span className="absolute top-4 left-5 font-mono text-[11px] tracking-wide text-white/45">
        {entry.n}
      </span>
      <div ref={ref} className="flex flex-1 items-center justify-center">
        {box.w > 0 && <Wordmark spec={entry.spec} capPx={capPx} />}
      </div>
      <span className="absolute bottom-4 left-5 font-mono text-[11px] tracking-wide text-white/45 transition-colors group-hover:text-white/80">
        {entry.family} · {entry.weight}
      </span>
    </button>
  );
}

function Viewer({
  entries,
  index,
  onMove,
  onClose,
}: {
  entries: Entry[];
  index: number;
  onMove: (to: number) => void;
  onClose: () => void;
}) {
  const entry = entries[index];
  const [view, setView] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const measure = () => setView({ w: window.innerWidth, h: window.innerHeight });
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove((index + 1) % entries.length);
      if (e.key === "ArrowLeft") onMove((index - 1 + entries.length) % entries.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, entries.length, onMove, onClose]);

  const capPx = Math.min((0.9 * view.w) / aspect(entry.spec), view.h * 0.5);

  return (
    <div
      role="dialog"
      aria-label={`${entry.family} ${entry.weight}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex cursor-zoom-out flex-col items-center justify-center bg-black text-white"
    >
      {view.w > 0 && <Wordmark spec={entry.spec} capPx={capPx} />}
      <div className="absolute inset-x-0 bottom-0 flex items-baseline gap-6 px-8 py-7 font-mono text-[11px] tracking-wide text-white/55">
        <span className="text-white">{entry.n}</span>
        <span>
          {entry.family} · {entry.weight}
        </span>
        <span className="ml-auto">← → bladeren · esc sluiten</span>
      </div>
    </div>
  );
}

/** WIN WIN in every candidate face, grouped, numbered and side by side. */
export function TypeGallery() {
  const faces = useFaces();
  const [mode, setMode] = useState<Mode>("breedte");
  const [open, setOpen] = useState<number | null>(null);

  const reference = useMemo<Entry[]>(
    () => [
      { n: "nu", family: "Nu", weight: "het logo met ronding", section: "Referentie", spec: currentSpec() },
      { n: "00", family: "Zonder ronding", weight: "de logoletters, scherp", section: "Referentie", spec: sharpSpec() },
    ],
    [],
  );

  const all = useMemo(() => [...reference, ...(faces?.entries ?? [])], [reference, faces]);

  // All equally tall: as tall as the widest one allows.
  const capShare = useMemo(
    () => Math.min(...all.map((e) => FILL / aspect(e.spec))),
    [all],
  );

  const sections = [
    { name: "Referentie", note: "Het logo zoals het nu is, en dezelfde letters vóór de ronding." },
    ...GROUPS,
  ];

  const close = useCallback(() => setOpen(null), []);

  return (
    <div className="flex flex-col gap-16">
      <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-wide">
        <div className="flex gap-1 rounded-full bg-[rgb(var(--ink)/0.08)] p-1">
          {(
            [
              ["breedte", "Even breed"],
              ["hoogte", "Even hoog"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setMode(value)}
              aria-pressed={mode === value}
              className={`cursor-pointer rounded-full px-4 py-2 transition-colors ${
                mode === value
                  ? "bg-[rgb(var(--ink))] text-[var(--background)]"
                  : "text-[rgb(var(--ink)/0.55)] hover:text-[rgb(var(--ink))]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="text-[rgb(var(--ink)/0.45)]">
          {faces ? `${faces.entries.length} letters` : "Letters laden…"} · klik voor groot
        </span>
      </div>

      {sections.map((section) => {
        const entries = all.filter((e) => e.section === section.name);
        if (!entries.length) return null;
        return (
          <section key={section.name} className="flex flex-col gap-6">
            <header className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
              <h2 className="text-2xl font-semibold tracking-tight">{section.name}</h2>
              <p className="text-[rgb(var(--ink)/0.5)]">{section.note}</p>
            </header>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {entries.map((entry) => (
                <Card
                  key={entry.n}
                  entry={entry}
                  mode={mode}
                  capShare={capShare}
                  onOpen={() => setOpen(all.indexOf(entry))}
                />
              ))}
            </div>
          </section>
        );
      })}

      {faces && faces.missing.length > 0 && (
        <p className="font-mono text-[11px] text-[rgb(var(--ink)/0.4)]">
          Niet gevonden op deze Mac: {faces.missing.join(", ")}
        </p>
      )}

      {open !== null && (
        <Viewer entries={all} index={open} onMove={setOpen} onClose={close} />
      )}
    </div>
  );
}
