"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Music, Sparkles } from "lucide-react";
import { CakeSvg } from "@/components/art";
import { PageShell } from "@/components/page-shell";
import { Eyebrow, Reveal, SplitTitle, Ticker } from "@/components/ui";
import { useFx } from "@/components/fx";
import { sfx } from "@/lib/sound";

const WISHES = ["Que este año te quiera mucho", "Que no te falte nunca una razón para reír", "Que los planes locos se hagan realidad", "Que todo lo bonito te encuentre", "Y que sigas siendo tan tú"];

export default function Pastel() {
  const { confetti } = useFx();
  const [candles, setCandles] = useState([true, true, true, true, true]);
  const [smoke, setSmoke] = useState<number[]>([]);
  const [wish, setWish] = useState("");
  const [singing, setSinging] = useState(false);
  const out = useRef(new Set<number>());
  const allOut = candles.every((c) => !c);

  const blow = useCallback((i: number) => {
    if (out.current.has(i)) return;
    out.current.add(i);
    sfx.unlock();
    setCandles((c) => c.map((v, idx) => (idx === i ? false : v)));
    setSmoke((s) => [...s, i]);
    setTimeout(() => setSmoke((s) => s.filter((x) => x !== i)), 1500);
  }, []);

  // la canción suena sola; al terminar el tiempo, las velitas se apagan
  useEffect(() => {
    const timers: number[] = [];
    timers.push(
      window.setTimeout(() => {
        setSinging(true);
        timers.push(
          window.setTimeout(() => {
            setSinging(false);
            [0, 1, 2, 3, 4].forEach((i) => timers.push(window.setTimeout(() => blow(i), i * 260)));
          }, 14000)
        );
      }, 1000)
    );
    return () => timers.forEach(clearTimeout);
  }, [blow]);

  useEffect(() => {
    if (!allOut) return;
    const t = setTimeout(() => confetti(160), 500);
    return () => clearTimeout(t);
  }, [allOut, confetti]);

  return (
    <PageShell
      tone="dark"
      palette={["#ff3d8b", "#8b1d5a", "#ff8a5c"]}
      particles="dots"
      ready={allOut}
      hint="Cantando…"
      autoDelay={5000}
      overlay={
        <div
          className="pointer-events-none absolute inset-0 z-[5] transition-opacity duration-1000"
          style={{ opacity: allOut ? 0 : 1, background: "radial-gradient(circle at 50% 50%, rgba(255,150,90,.18), rgba(24,3,14,.92) 58%)" }}
        />
      }
    >
      <Reveal><Eyebrow n="02">Pastel</Eyebrow></Reveal>
      <SplitTitle text={allOut ? "Deseo concedido" : singing ? "Cumpleaños feliz" : "Pide un deseo"} className="text-5xl sm:text-7xl" />
      <Reveal delay={0.2}>
        {allOut ? (
          <p className="soft inline-flex items-center gap-2 text-lg"><Sparkles size={16} /> Se prendieron las luces</p>
        ) : (
          <div className="flex flex-col items-center">
            <p className="soft inline-flex items-center gap-2 text-xs uppercase tracking-widest"><Music size={14} className={singing ? "animate-bounce" : ""} /> Pide un deseo mientras suena</p>
            <Ticker phrases={WISHES} every={2800} className="!text-white" />
          </div>
        )}
      </Reveal>

      <div className="h-12 text-center">
        {wish ? (
          <p key={wish} className="msg-in font-display text-2xl font-extrabold text-[#ffb3d1]">{wish}</p>
        ) : (
          <button
            onClick={() => { sfx.unlock(); confetti(60); setWish(WISHES[Math.floor(Math.random() * WISHES.length)]); setTimeout(() => setWish(""), 3500); }}
            className="btn btn-glass"
          >
            <Sparkles size={16} /> Pedir un deseo
          </button>
        )}
      </div>

      <div className="relative z-10 mt-2 w-full max-w-sm">
        <CakeSvg lit={candles} smoke={smoke} glow={singing || !allOut} onBlow={blow} className="w-full drop-shadow-[0_30px_50px_rgba(255,45,122,.35)]" />
      </div>
    </PageShell>
  );
}
