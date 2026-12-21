"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useFx } from "./fx";

export function SoundToggle() {
  const { muted, toggleMute } = useFx();
  return (
    <button
      onClick={toggleMute}
      aria-label={muted ? "Activar sonido" : "Silenciar"}
      className="fixed right-4 top-4 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-white/50 text-[#3b0a22] shadow-lg backdrop-blur-xl transition hover:scale-105"
    >
      {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
    </button>
  );
}
