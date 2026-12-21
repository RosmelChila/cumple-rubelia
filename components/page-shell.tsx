"use client";

import { ViewTransition, useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { PAGES, indexOfPath, transitionTo } from "@/lib/pages";
import { sfx } from "@/lib/sound";
import { Sparkles, type Variant } from "./particles";

const map = {
  "t-circle": "t-circle",
  "t-wipe-up": "t-wipe-up",
  "t-wipe-side": "t-wipe-side",
  "t-curtain": "t-curtain",
  "t-iris": "t-iris",
  "t-diag": "t-diag",
  "t-zoom-in": "t-zoom-in",
  "nav-back": "nav-back",
  default: "none",
} as const;

export function PageShell({
  children,
  tone = "light",
  palette = ["#ff9ec7", "#ffc2dc", "#ffd6a5"],
  particles = "dots",
  overlay,
  ready = true,
  hint,
  passThrough = false,
  autoDelay = 4500,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  palette?: [string, string, string];
  particles?: Variant;
  overlay?: ReactNode;
  ready?: boolean;
  hint?: string;
  passThrough?: boolean;
  autoDelay?: number;
}) {
  const router = useRouter();
  const i = indexOfPath(usePathname());
  const prev = PAGES[i - 1];
  const next = PAGES[i + 1];
  const dark = tone === "dark";

  // Cuando la escena termina, pasa sola a la siguiente (salvo que vengas de volver atrás).
  const nextHref = next?.href;
  useEffect(() => {
    if (!ready || !nextHref) return;
    if (sessionStorage.getItem("noauto")) return;
    const t = setTimeout(() => {
      sfx.whoosh();
      router.push(nextHref, { transitionTypes: [transitionTo(i, i + 1)] });
    }, autoDelay);
    return () => clearTimeout(t);
  }, [ready, nextHref, autoDelay, i, router]);

  return (
    <ViewTransition enter={map} exit={map} default="none">
      <main
        className={`tone-${tone} ink relative h-dvh w-full overflow-hidden ${dark ? "bg-[#2a0518]" : "bg-[#fff0f6]"}`}
      >
        {/* fondo: manchas de color + partículas + grano */}
        <div aria-hidden className="absolute inset-0 z-0 overflow-hidden">
          <div className="aurora" style={{ width: "70vmax", height: "70vmax", left: "-22vmax", top: "-28vmax", background: palette[0], animation: "drift1 24s ease-in-out infinite" }} />
          <div className="aurora" style={{ width: "62vmax", height: "62vmax", right: "-22vmax", top: "8vmax", background: palette[1], animation: "drift2 28s ease-in-out infinite" }} />
          <div className="aurora" style={{ width: "58vmax", height: "58vmax", left: "4vmax", bottom: "-30vmax", background: palette[2], animation: "drift3 26s ease-in-out infinite" }} />
          <div className="grain absolute inset-0" />
        </div>
        <Sparkles variant={particles} dark={dark} />
        {overlay}

        {/* progreso de la historia */}
        <div aria-hidden className="absolute inset-x-0 top-0 z-20 flex gap-1 px-4 pt-2">
          {PAGES.map((p, k) => (
            <span key={p.href} className={`h-[3px] flex-1 rounded-full ${dark ? "bg-white/20" : "bg-[#ff3d8b]/15"}`}>
              <span
                className="block h-full origin-left rounded-full bg-[#ff3d8b] transition-transform duration-700"
                style={{ transform: `scaleX(${k < i ? 1 : k === i ? 1 : 0})`, opacity: k === i ? 1 : 0.6 }}
              />
            </span>
          ))}
        </div>

        <div
          className={`relative z-10 mx-auto flex h-dvh max-w-3xl flex-col items-center gap-3 px-5 pb-4 pt-[4.75rem] text-center ${
            passThrough ? "pointer-events-none" : ""
          }`}
        >
          <div className="flex min-h-0 w-full flex-1 flex-col items-center justify-center gap-[clamp(.5rem,1.8vh,1.25rem)]">{children}</div>
          <div className="pointer-events-auto flex w-full items-center justify-between gap-3">
            {prev ? (
              <Link
                href={prev.href}
                transitionTypes={[transitionTo(i, i - 1)]}
                onClick={() => { sfx.whoosh(); sessionStorage.setItem("noauto", "1"); }}
                className="btn btn-glass"
              >
                <ArrowLeft size={18} /> {prev.label}
              </Link>
            ) : <span />}
            {next ? (
              ready ? (
                <Link
                  href={next.href}
                  transitionTypes={[transitionTo(i, i + 1)]}
                  onClick={() => { sfx.unlock(); sfx.whoosh(); sessionStorage.removeItem("noauto"); }}
                  className="btn btn-primary relative overflow-hidden"
                >
                  <span className="countdown absolute inset-0 bg-white/25" style={{ animationDuration: `${autoDelay}ms` }} />
                  <span className="relative">{next.label}</span>
                  <ArrowRight size={18} className="relative" />
                </Link>
              ) : (
                <span className="btn btn-glass !cursor-default opacity-70">
                  <Lock size={14} /> {hint ?? "Termina esto primero"}
                </span>
              )
            ) : <span />}
          </div>
        </div>
      </main>
    </ViewTransition>
  );
}
