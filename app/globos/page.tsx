"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BalloonSvg } from "@/components/art";
import { PageShell } from "@/components/page-shell";
import { AnimatePresence, motion } from "motion/react";
import { Eyebrow, Reveal, SplitTitle } from "@/components/ui";
import { useFx } from "@/components/fx";
import { sfx } from "@/lib/sound";

const WORD = "RUBELIA".split("");
const PHRASES = ["Radiante, así se te ve", "Única, como pocas", "Brillas donde llegas", "Eres de las buenas", "Lo mereces todo", "Increíble, así eres", "Amable y especial"];
const COLORS = ["#ff3d8b", "#ff7eb6", "#ffa6c9", "#e879f9", "#ff6b9d", "#fb7185", "#f472b6"];
const X = [9, 23, 37, 51, 65, 79, 92];
const Y = [40, 140, 0, 160, 50, 130, 20];

type Burst = { id: number; x: number; y: number; color: string };
let bid = 0;

export default function Globos() {
  const { confetti } = useFx();
  const [popped, setPopped] = useState<boolean[]>(WORD.map(() => false));
  const [last, setLast] = useState(-1);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const done = popped.every(Boolean);
  const poppedRef = useRef(WORD.map(() => false));

  const pop = useCallback((i: number) => {
    if (poppedRef.current[i]) return;
    poppedRef.current[i] = true;
    sfx.unlock();
    setPopped([...poppedRef.current]);
    setLast(i);
    const b: Burst = { id: bid++, x: X[i], y: Y[i] / 3.3 + 12, color: COLORS[i] };
    setBursts((x) => [...x, b]);
    setTimeout(() => setBursts((x) => x.filter((y) => y.id !== b.id)), 700);
    if (poppedRef.current.every(Boolean)) setTimeout(() => confetti(160), 350);
  }, [confetti]);

  // si nadie los toca durante un rato, se reventan solos uno tras otro
  const [auto, setAuto] = useState(false);
  useEffect(() => {
    if (done || auto) return;
    const t = setTimeout(() => setAuto(true), 8000);
    return () => clearTimeout(t);
  }, [popped, done, auto]);

  useEffect(() => {
    if (!auto || done) return;
    const iv = setInterval(() => {
      const i = poppedRef.current.findIndex((p) => !p);
      if (i >= 0) pop(i);
    }, 450);
    return () => clearInterval(iv);
  }, [auto, done, pop]);

  return (
    <PageShell palette={["#ffa6cf", "#f0b8ff", "#ffd0dd"]} particles="bubbles" ready={done} hint="Revienta los globos" autoDelay={4500}>
      <Reveal><Eyebrow n="03">Globos</Eyebrow></Reveal>
      <SplitTitle text="Cada globo guarda una letra" className="t-xl" />
      <Reveal delay={0.2}><p className="soft text-sm">Revéntalos, o espera y se revientan solos</p></Reveal>

      <div className="relative h-[34vh] w-full max-w-md">
        {WORD.map((l, i) =>
          popped[i] ? null : (
            <button
              key={i}
              onClick={() => pop(i)}
              aria-label="Globo"
              className="balloon-in absolute w-[clamp(2.4rem,8.5vh,3.5rem)]"
              style={{ left: `${X[i]}%`, top: `${Y[i] / 3.3}%`, marginLeft: -22, animationDelay: `${i * 0.12}s` }}
            >
              <div className="bob" style={{ animationDuration: `${2.6 + (i % 3) * 0.7}s`, animationDelay: `${i * 0.3}s` }}>
                <BalloonSvg color={COLORS[i]} className="h-auto w-full" />
              </div>
            </button>
          )
        )}
        {bursts.map((b) => (
          <div key={b.id} className="pointer-events-none absolute" style={{ left: `${b.x}%`, top: `${b.y}%` }}>
            {Array.from({ length: 10 }, (_, k) => (
              <span key={k} className="spark absolute h-2.5 w-2.5 rounded-full" style={{ background: b.color, ["--a" as string]: `${k * 36}deg` }} />
            ))}
          </div>
        ))}
      </div>

      <div className="relative h-8 w-full">
        <AnimatePresence mode="wait">
          {last >= 0 && (
            <motion.p
              key={last}
              className="absolute inset-0 text-xl font-bold"
              style={{ color: COLORS[last] }}
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              {WORD[last]} — {PHRASES[last]}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className={`glass flex gap-1 rounded-3xl px-4 py-2 ${done ? "word-glow" : ""}`}>
        {WORD.map((l, i) => (
          <span key={i} className="flex h-[7vh] w-[clamp(1.6rem,9vw,2.25rem)] items-center justify-center font-display text-[clamp(1.6rem,5.5vh,3rem)] font-extrabold" style={{ color: COLORS[i] }}>
            {popped[i] ? <span className="letter-in">{l}</span> : <span className="opacity-25">·</span>}
          </span>
        ))}
      </div>
    </PageShell>
  );
}
