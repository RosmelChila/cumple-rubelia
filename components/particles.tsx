"use client";

import { useId, useMemo } from "react";
import { Particles, ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { loadEmojiShape } from "@tsparticles/shape-emoji";
import type { Engine, ISourceOptions } from "@tsparticles/engine";

export function ParticlesRoot({ children }: { children: React.ReactNode }) {
  return (
    <ParticlesProvider
      init={async (engine: Engine) => {
        await loadSlim(engine);
        await loadEmojiShape(engine);
      }}
    >
      {children}
    </ParticlesProvider>
  );
}

export type Variant = "dots" | "bubbles" | "hearts";

function options(v: Variant, dark: boolean): ISourceOptions {
  const base = {
    fullScreen: { enable: false },
    background: { color: "transparent" },
    fpsLimit: 30,
    detectRetina: false,
  };
  const colors = dark ? ["#ffffff", "#ffc2dc", "#ff7eb6"] : ["#ffffff", "#ff9ec7", "#ff5fa2"];
  if (v === "dots")
    return {
      ...base,
      particles: {
        number: { value: 28, density: { enable: true } },
        color: { value: colors },
        shape: { type: "circle" },
        size: { value: { min: 0.8, max: 2.8 } },
        opacity: { value: { min: 0.2, max: dark ? 1 : 0.8 }, animation: { enable: true, speed: 0.8, sync: false } },
        move: { enable: true, speed: 0.25, direction: "none", random: true, outModes: { default: "out" } },
      },
    };
  if (v === "bubbles")
    return {
      ...base,
      particles: {
        number: { value: 10, density: { enable: true } },
        color: { value: colors },
        shape: { type: "circle" },
        size: { value: { min: 5, max: 18 } },
        opacity: { value: { min: 0.15, max: 0.45 } },
        stroke: { width: 1, color: "#ffffff" },
        move: { enable: true, speed: { min: 0.5, max: 1.4 }, direction: "top", outModes: { default: "out" } },
      },
    };
  return {
    ...base,
    particles: {
      number: { value: 8, density: { enable: true } },
      shape: { type: "emoji", options: { emoji: { value: ["💗", "💖", "🌸", "✨"] } } },
      size: { value: { min: 10, max: 20 } },
      opacity: { value: { min: 0.35, max: 0.8 } },
      move: { enable: true, speed: { min: 0.5, max: 1.2 }, direction: "top", outModes: { default: "out" } },
    },
  };
}

export function Sparkles({ variant = "dots", dark = false }: { variant?: Variant; dark?: boolean }) {
  const id = "p" + useId().replace(/:/g, "");
  const opts = useMemo(() => options(variant, dark), [variant, dark]);
  return <Particles id={id} options={opts} className="pointer-events-none absolute inset-0 z-[1]" />;
}
