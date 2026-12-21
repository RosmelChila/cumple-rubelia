"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { soundtrack } from "@/lib/soundtrack";

// Mini reproductor visible (YouTube exige que el reproductor se vea) con la banda sonora.
export function Soundtrack() {
  const ref = useRef<HTMLDivElement>(null);
  const path = usePathname();

  // cada escena tiene su propia canción
  useEffect(() => { soundtrack.play(path); }, [path]);

  useEffect(() => {
    if (ref.current) { soundtrack.attach(ref.current); soundtrack.boot(); }
    // el primer toque en cualquier parte activa la música
    const go = () => soundtrack.start();
    window.addEventListener("pointerdown", go, { once: true });
    return () => window.removeEventListener("pointerdown", go);
  }, []);

  return (
    <div
      ref={ref}
      className="fixed left-4 top-4 z-40 h-[58px] w-[104px] overflow-hidden rounded-xl border border-white/60 bg-white/40 shadow-xl backdrop-blur-xl [&_iframe]:h-full [&_iframe]:w-full"
    />
  );
}
