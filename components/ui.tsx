"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

const EASE = [0.2, 0.8, 0.2, 1] as const;

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

// Texto grande que sube palabra por palabra (efecto de sitios modernos)
export function SplitTitle({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <h2 className={`font-display font-extrabold leading-[0.95] tracking-tight ${className}`} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden>
          <motion.span
            className="inline-block"
            initial={{ y: "110%", rotate: 4 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 0.8, delay: delay + i * 0.09, ease: EASE }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </h2>
  );
}

export function Eyebrow({ n, children }: { n: string; children: ReactNode }) {
  return (
    <p className="soft text-xs font-semibold uppercase tracking-[0.28em]">
      <span className="text-[#ff3d8b]">{n}</span> <span className="mx-1 opacity-50">/</span> {children}
    </p>
  );
}

export const gradientText = "bg-gradient-to-br from-[#ff3d8b] via-[#ff6fa8] to-[#ff9ec7] bg-clip-text text-transparent";

// Frases que van cambiando solas, con fundido
export function Ticker({ phrases, every = 3200, className = "" }: { phrases: string[]; every?: number; className?: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % phrases.length), every);
    return () => clearInterval(t);
  }, [phrases.length, every]);
  return (
    <div className={`relative h-[clamp(2.2rem,6vh,3.5rem)] w-full max-w-sm ${className}`} aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.p
          key={i}
          className="absolute inset-0 flex items-center justify-center px-2 text-[clamp(.95rem,2.4vh,1.15rem)] font-medium leading-snug"
          initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
          transition={{ duration: 0.5 }}
        >
          {phrases[i]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
