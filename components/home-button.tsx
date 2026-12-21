"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { RotateCcw } from "lucide-react";

// Botón fijo arriba: vuelve al inicio y reinicia toda la historia
export function HomeButton() {
  const path = usePathname();
  return (
    <Link
      href="/"
      transitionTypes={["nav-back"]}
      onClick={() => sessionStorage.removeItem("noauto")}
      aria-label="Volver al inicio"
      className="fixed right-16 top-5 z-40 flex h-10 items-center gap-1.5 rounded-full border border-white/60 bg-white/50 px-3.5 text-sm font-semibold text-[#3b0a22] shadow-lg backdrop-blur-xl transition hover:scale-105"
    >
      <RotateCcw size={16} />
      <span>{path === "/" ? "Reiniciar" : "Inicio"}</span>
    </Link>
  );
}
