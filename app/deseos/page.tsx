"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { Adventure, HeartIcon } from "@/components/art";
import { PageShell } from "@/components/page-shell";
import { Eyebrow } from "@/components/ui";
import { useFx } from "@/components/fx";
import { sfx } from "@/lib/sound";

const HUES = [330, 340, 320, 350, 300, 25];
const TITLE = "¡Feliz cumpleaños, Rubelia!".split(" ");
const BODY =
  "Que hoy te consientan mucho y que este nuevo año de vida te traiga miles de motivos para sonreír.".split(" ");
const CLOSE = "¡Un abrazo grande!";

type Rocket = { x: number; y: number; ty: number; hue: number };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; hue: number };

export default function Deseos() {
  const { confetti } = useFx();
  const canvas = useRef<HTMLCanvasElement>(null);
  const launch = useRef<(x?: number, y?: number) => void>(() => {});
  const waText = encodeURIComponent(
    "Hola Rosmel, ¡gracias por la sorpresa! 💗"
  );

  useEffect(() => {
    const t = setTimeout(() => { sfx.fanfare(); confetti(100); }, 500);
    return () => clearTimeout(t);
  }, [confetti]);

  useEffect(() => {
    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0, h = 0;
    const resize = () => {
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];
    launch.current = (x = Math.random() * w, y = h * (0.12 + Math.random() * 0.4)) => {
      rockets.push({ x, y: h, ty: y, hue: HUES[Math.floor(Math.random() * HUES.length)] });
    };

    let raf = 0;
    let last = 0;
    const frame = (t = 0) => {
      raf = requestAnimationFrame(frame);
      if (t - last < 33) return;
      last = t;
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.16)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y -= 8;
        ctx.fillStyle = `hsl(${r.hue} 100% 80%)`;
        ctx.fillRect(r.x - 1.5, r.y, 3, 10);
        if (r.y <= r.ty) {
          rockets.splice(i, 1);
          sfx.boom();
          const n = 36;
          for (let k = 0; k < n && sparks.length < 260; k++) {
            const a = (k / n) * Math.PI * 2;
            const sp = 1.5 + Math.random() * 3.6;
            sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, hue: r.hue + Math.random() * 40 - 20 });
          }
        }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx; s.y += s.vy; s.vy += 0.035; s.vx *= 0.985; s.life -= 0.016;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.fillStyle = `hsl(${s.hue} 100% 65% / ${s.life})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, 2.4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };
    frame();

    const auto = setInterval(() => launch.current(), 2000);
    const first = setTimeout(() => launch.current(), 400);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(auto);
      clearTimeout(first);
      window.removeEventListener("resize", resize);
    };
  }, []);

  function onPointer(e: React.PointerEvent<HTMLCanvasElement>) {
    sfx.unlock();
    const r = e.currentTarget.getBoundingClientRect();
    launch.current(e.clientX - r.left, e.clientY - r.top);
  }

  const word = (w: string, i: number, base: number, step: number) => (
    <motion.span
      key={i}
      className="inline-block"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: base + i * step, duration: 0.6 }}
    >
      {w}&nbsp;
    </motion.span>
  );

  return (
    <PageShell
      tone="dark"
      palette={["#ff3d8b", "#7c2dbf", "#be185d"]}
      particles="dots"
      passThrough
      overlay={
        <>
          <Adventure className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] aspect-[400/220] max-h-[40vh] w-full" />
          <canvas ref={canvas} onPointerDown={onPointer} className="absolute inset-0 z-[6] h-full w-full touch-none" />
        </>
      }
    >
      <Eyebrow n="06">Final</Eyebrow>
      <div className="glass rounded-[2rem] px-5 py-[clamp(.9rem,3vh,2rem)]">
        <h2 className="font-display t-xl font-extrabold leading-[1] tracking-tight">
          <span className="text-white">
            {TITLE.map((w, i) => word(w, i, 0.4, 0.28))}
          </span>
        </h2>
        <p className="mx-auto mt-[1.5vh] max-w-md text-[clamp(.9rem,2.3vh,1.15rem)] leading-snug text-white/90">
          {BODY.map((w, i) => word(w, i, 1.5, 0.12))}
        </p>
        <motion.p
          className="mt-[1.5vh] inline-flex items-center gap-2 font-display text-[clamp(1.3rem,3.6vh,1.9rem)] font-extrabold text-[#ffb3d1]"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5 + BODY.length * 0.12 + 0.3, type: "spring", stiffness: 160, damping: 12 }}
        >
          {CLOSE} <HeartIcon className="h-7 w-7" />
        </motion.p>
        <motion.div
          className="mt-[2vh] border-t border-white/15 pt-[1.5vh]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 + BODY.length * 0.12 + 1.2, duration: 0.9 }}
        >
          <p className="text-sm text-white/60">con mucho cariño,</p>
          <p className="font-display text-2xl font-extrabold text-white">De Rosmel, para ti</p>
        </motion.div>
      </div>

      <p className="pointer-events-none text-sm text-white/50 [@media(max-height:720px)]:hidden">Toca el cielo para lanzar fuegos artificiales</p>
      <a
        href={`https://wa.me/51917066953?text=${waText}`}
        target="_blank"
        rel="noreferrer"
        onClick={() => sfx.sparkle()}
        className="btn btn-primary pointer-events-auto text-lg"
      >
        <MessageCircle size={20} /> Responder por WhatsApp
      </a>
    </PageShell>
  );
}
