"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "motion/react";
import { CatRose, GiftBox, HeartIcon, StarIcon } from "@/components/art";
import { PageShell } from "@/components/page-shell";
import { Eyebrow, Reveal, SplitTitle, Ticker, gradientText } from "@/components/ui";
import { useFx } from "@/components/fx";
import { sfx } from "@/lib/sound";
import { soundtrack } from "@/lib/soundtrack";

const WAITING = ["Dentro hay algo hecho para ti", "Ábrelo con calma, sin prisa", "Prometo que vale la pena"];
const OPENED = ["Hoy el mundo celebra que existes", "Qué bonito poder desearte un feliz día", "Prepárate: vienen más sorpresas", "Espero que hoy sonrías mucho"];
const NAME = "Rubelia".split("");
const BURST = Array.from({ length: 12 }, (_, i) => i);

export default function Regalo() {
  const { confetti } = useFx();
  const [started, setStarted] = useState(() => soundtrack.isStarted());
  const [taps, setTaps] = useState(0);
  const open = taps >= 3;
  const [cat, setCat] = useState(false);
  const [arrived, setArrived] = useState(false);
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => setCat(true), 1000);
    const t2 = setTimeout(() => setArrived(true), 1000 + 3600);
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, [open]);

  const tap = useCallback(() => {
    if (open) return;
    sfx.unlock();
    const n = taps + 1;
    setTaps(n);
    if (n >= 3) setTimeout(() => confetti(200), 250);
  }, [open, taps, confetti]);

  // si nadie toca, el regalo se abre solo
  useEffect(() => {
    if (open || !started) return;
    const t = setTimeout(tap, taps === 0 ? 7000 : 1800);
    return () => clearTimeout(t);
  }, [open, started, taps, tap]);

  const hint = ["Toca el regalo", "Sigue… se mueve", "Una más"][taps];

  return (
    <PageShell palette={["#ff9ec7", "#ffc9de", "#ffd9b0"]} particles="bubbles" ready={open} hint="Abre el regalo" autoDelay={6000}>
      {!started && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-[#fff0f6]/70 px-5 backdrop-blur-xl">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            className="glass flex max-w-sm flex-col items-center gap-5 rounded-[2rem] px-8 py-10 text-center"
          >
            <HeartIcon className="h-10 w-10" />
            <h1 className="font-display text-4xl font-extrabold leading-none tracking-tight text-[#3b0a22]">
              Rubelia, <span className={gradientText}>tengo una sorpresa</span>
            </h1>
            <p className="text-sm text-[#3b0a22]/60">Sube el volumen. Esto va con música.</p>
            <button onClick={() => { sfx.unlock(); setStarted(true); }} className="btn btn-primary glow-pulse text-lg">
              Empezar
            </button>
          </motion.div>
        </div>
      )}

      <Reveal>
        <Eyebrow n="01">Regalo</Eyebrow>
      </Reveal>

      {!open ? (
        <SplitTitle text={hint} className="text-5xl sm:text-6xl" />
      ) : (
        <div className="flex flex-col items-center gap-1">
          <Reveal><p className="soft text-lg font-semibold">¡Feliz cumpleaños!</p></Reveal>
          <h1 className="flex font-display text-7xl font-extrabold tracking-tight sm:text-9xl" aria-label="Rubelia">
            {NAME.map((l, i) => (
              <motion.span
                key={i}
                className={`inline-block ${gradientText}`}
                initial={{ y: 60, opacity: 0, rotate: 8 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 160, damping: 14, delay: 0.3 + i * 0.07 }}
              >
                {l}
              </motion.span>
            ))}
          </h1>
        </div>
      )}

      <div className="relative mt-2 h-72 w-60">
        {open && <div className="rays absolute -inset-28 -z-10" />}
        <div className="absolute inset-4 -z-10 rounded-full bg-[#ff5fa2]/30 blur-3xl" />
        {open &&
          BURST.map((i) => (
            <span
              key={i}
              className="rise-up absolute left-1/2 top-24 block h-8 w-8"
              style={{ ["--dx" as string]: `${(i - 5.5) * 24}px`, ["--rot" as string]: `${(i - 5.5) * 8}deg`, animationDelay: `${i * 0.06}s` }}
            >
              {i % 2 ? <HeartIcon className="h-full w-full" color={i % 4 === 1 ? "#ff3d8b" : "#ff9ec7"} /> : <StarIcon className="h-full w-full" color="#ffd166" />}
            </span>
          ))}
        {cat && (
          <div className={`cat-walk pointer-events-none absolute -left-14 bottom-0 z-20 w-32 ${arrived ? "" : "walking"}`}>
            {arrived && (
              <motion.p
                initial={{ opacity: 0, y: 8, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 14 }}
                className="glass absolute -top-9 left-6 whitespace-nowrap rounded-2xl rounded-bl-sm px-3 py-1.5 text-sm font-bold text-[#3b0a22]"
              >
                Para ti 🌹
              </motion.p>
            )}
            <div className="cat-bob"><CatRose className="w-full" /></div>
          </div>
        )}
        <button
          key={taps}
          onClick={tap}
          aria-label="Abrir regalo"
          className={`absolute inset-0 cursor-pointer ${taps > 0 && !open ? "shake" : ""} ${!taps ? "float" : ""}`}
        >
          <GiftBox open={open} className="h-full w-full drop-shadow-[0_24px_30px_rgba(255,45,122,.35)]" />
        </button>
      </div>

      {!open ? (
        <div className="flex w-full flex-col items-center gap-2">
        <Ticker phrases={WAITING} className="soft !h-8 !text-sm" />
        <div className="flex gap-2" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span key={i} className={`h-2 rounded-full transition-all ${i < taps ? "w-8 bg-[#ff3d8b]" : "w-2 bg-[#ff3d8b]/25"}`} />
          ))}
        </div>
        </div>
      ) : (
        <Reveal delay={1.2} className="w-full"><Ticker phrases={OPENED} className="soft" /></Reveal>
      )}
    </PageShell>
  );
}
