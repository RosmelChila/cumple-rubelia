"use client";

import { useEffect, useState } from "react";
import { HeartIcon } from "@/components/art";
import { PageShell } from "@/components/page-shell";
import { Eyebrow, Reveal, SplitTitle } from "@/components/ui";
import { useFx } from "@/components/fx";
import { sfx } from "@/lib/sound";

export default function Carta() {
  const { confetti } = useFx();
  const [open, setOpen] = useState(false);

  function openIt() {
    if (open) return;
    sfx.unlock();
    setOpen(true);
    setTimeout(() => confetti(80), 900);
  }

  useEffect(() => {
    if (open) return;
    const t = setTimeout(openIt, 4000);
    return () => clearTimeout(t);
  });

  return (
    <PageShell palette={["#ffa6cf", "#ffd0dd", "#ffe0c2"]} particles="hearts" ready={open} hint="Abre la carta" autoDelay={9000}>
      <Reveal><Eyebrow n="05">Carta</Eyebrow></Reveal>
      <SplitTitle text={open ? "Para ti" : "Llegó una carta"} className="text-5xl sm:text-6xl" />

      <button onClick={openIt} aria-label="Abrir carta" className={`relative mt-40 h-44 w-72 ${open ? "env-open" : "float"}`}>
        {/* sobre trasero */}
        <span className="absolute inset-0 rounded-2xl bg-[#ff9ec7] shadow-[0_24px_40px_rgba(255,45,122,.3)]" />
        {/* carta */}
        <span className="letter absolute inset-x-4 bottom-3 top-2 z-10 flex flex-col justify-start rounded-xl bg-[#fffdf9] p-4 text-left shadow-md" style={{ height: open ? 230 : undefined }}>
          <span className="font-display text-lg font-extrabold text-[#ff3d8b]">Querida Rubelia,</span>
          {open && (
            <span className="mt-1 text-[13px] leading-snug text-[#3b0a22]/80">
              Quise que hoy tuvieras un detalle. Que este año te sorprenda con cosas lindas y que nunca te falten motivos para sonreír.
            </span>
          )}
        </span>
        {/* frente del sobre */}
        <svg viewBox="0 0 288 176" className="absolute inset-0 z-20 h-full w-full" aria-hidden>
          <path d="M0 24 L144 110 L288 24 V160 a16 16 0 0 1 -16 16 H16 a16 16 0 0 1 -16 -16Z" fill="#ff7eb6" />
          <path d="M0 160 L110 92 M288 160 L178 92" stroke="#fff" strokeOpacity=".35" strokeWidth="2" />
        </svg>
        {/* solapa */}
        <svg viewBox="0 0 288 176" className="env-flap absolute inset-0 z-30 h-full w-full" style={{ zIndex: open ? 5 : 30 }} aria-hidden>
          <path d="M0 16 a16 16 0 0 1 16 -16 H272 a16 16 0 0 1 16 16 L144 112Z" fill="#ff5fa2" />
        </svg>
        {!open && <HeartIcon className="absolute left-1/2 top-[88px] z-40 h-8 w-8 -translate-x-1/2" color="#fff" />}
      </button>
      <div className={open ? "h-56" : "h-4"} aria-hidden />
    </PageShell>
  );
}
