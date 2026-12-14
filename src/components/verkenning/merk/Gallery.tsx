"use client";

import { useCallback, useEffect, useState } from "react";
import { Stage } from "./Stage";
import type { CardDef } from "./types";
import { CARDS as CORE } from "./cards/core";
import { CARDS as POSTERS } from "./cards/posters";
import { CARDS as DECK } from "./cards/deck";
import { CARDS as WEB } from "./cards/web";
import { C, MONO, SANS } from "./tokens";

const ALL: CardDef[] = [...CORE, ...POSTERS, ...WEB, ...DECK];

/** One card in the grid: the artwork on its own ground, its name under it. */
function Tile({ card, n, onOpen }: { card: CardDef; n: number; onOpen: () => void }) {
  return (
    <button type="button" onClick={onOpen} className="group flex cursor-zoom-in flex-col overflow-hidden rounded-[14px] text-left" style={{ background: "#16151A" }}>
      <Stage w={card.w} h={card.h} className="aspect-[1.18] w-full p-5 transition-transform" >
        <div className="h-full w-full" style={{ background: card.bg }}>
          <card.Art />
        </div>
      </Stage>
      <span className="flex items-baseline gap-3 px-5 py-4">
        <span style={{ fontFamily: MONO, fontSize: 11, color: "rgba(243,246,255,0.4)" }}>{String(n).padStart(2, "0")}</span>
        <span style={{ fontFamily: SANS, fontSize: 17, color: C.paper }}>{card.title}</span>
      </span>
    </button>
  );
}

/** The large view of one card, with the arrows to go through them. */
function Viewer({ index, onClose, onMove }: { index: number; onClose: () => void; onMove: (d: number) => void }) {
  const card = ALL[index];
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove(1);
      if (e.key === "ArrowLeft") onMove(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose, onMove]);
  return (
    <div className="fixed inset-0 z-50 flex flex-col" style={{ background: "rgba(8,7,10,0.96)" }} onClick={onClose}>
      <div className="flex items-baseline gap-4 px-8 pt-6 pb-4" onClick={(e) => e.stopPropagation()}>
        <span style={{ fontFamily: MONO, fontSize: 12, color: "rgba(243,246,255,0.45)" }}>
          {String(index + 1).padStart(2, "0")} / {ALL.length}
        </span>
        <span style={{ fontFamily: SANS, fontSize: 20, color: C.paper }}>{card.title}</span>
        {card.note && <span style={{ fontFamily: SANS, fontSize: 14, color: "rgba(243,246,255,0.5)" }}>{card.note}</span>}
        <span className="ml-auto" style={{ fontFamily: MONO, fontSize: 11, color: "rgba(243,246,255,0.4)" }}>
          ← → bladeren · esc sluiten
        </span>
      </div>
      <div className="min-h-0 flex-1 px-8 pb-8" onClick={(e) => e.stopPropagation()}>
        <Stage key={card.id} w={card.w} h={card.h} className="h-full w-full">
          <div className="h-full w-full" style={{ background: card.bg }}>
            <card.Art />
          </div>
        </Stage>
      </div>
    </div>
  );
}

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const move = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + ALL.length) % ALL.length)), []);
  const close = useCallback(() => setOpen(null), []);
  return (
    <>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {ALL.map((card, i) => (
          <Tile key={card.id} card={card} n={i + 1} onOpen={() => setOpen(i)} />
        ))}
      </div>
      {open !== null && <Viewer index={open} onClose={close} onMove={move} />}
    </>
  );
}
