"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { sfx } from "@/lib/sound";

const COLORS = ["#ff3d8b", "#ff7eb6", "#ffb3d1", "#ffffff", "#ffd6a5", "#c084fc"];

type Fx = { confetti: (n?: number) => void; muted: boolean; toggleMute: () => void };
const Ctx = createContext<Fx | null>(null);

export function useFx() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useFx fuera de FxProvider");
  return v;
}

export function FxProvider({ children }: { children: ReactNode }) {
  const [muted, setMuted] = useState(false);

  const confetti = useCallback((n = 80) => {
    import("canvas-confetti").then(({ default: c }) => {
      if (n >= 120) {
        // cañones laterales durante casi 1 segundo + explosión central
        const end = Date.now() + 600;
        const side = () => {
          c({ particleCount: 3, angle: 60, spread: 60, origin: { x: 0, y: 0.75 }, colors: COLORS });
          c({ particleCount: 3, angle: 120, spread: 60, origin: { x: 1, y: 0.75 }, colors: COLORS });
          if (Date.now() < end) requestAnimationFrame(side);
        };
        side();
        c({ particleCount: Math.round(n * 0.6), spread: 110, startVelocity: 48, origin: { y: 0.6 }, colors: COLORS });
        const heart = c.shapeFromText({ text: "💗", scalar: 3 });
        const star = c.shapeFromText({ text: "⭐", scalar: 3 });
        c({ particleCount: 8, spread: 120, startVelocity: 40, origin: { y: 0.6 }, shapes: [heart, star], scalar: 3 });
      } else {
        c({ particleCount: Math.round(n * 0.6), spread: 75, origin: { y: 0.7 }, colors: COLORS, scalar: 0.9, disableForReducedMotion: true });
      }
    });
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      sfx.setMuted(!m);
      if (m) sfx.click();
      return !m;
    });
  }, []);

  return <Ctx.Provider value={{ confetti, muted, toggleMute }}>{children}</Ctx.Provider>;
}
