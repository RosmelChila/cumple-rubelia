"use client";

import { useEffect, useRef, useState } from "react";
import { Heart, RotateCcw, Send } from "lucide-react";
import { HeartIcon } from "@/components/art";
import { PageShell } from "@/components/page-shell";
import { Eyebrow, Reveal, SplitTitle } from "@/components/ui";
import { sfx } from "@/lib/sound";

const MSGS = [
  "Oye Rubelia…",
  "Hoy es un día muy especial 🎂",
  "Quería decirte que me caes muy bien y que eres alguien especial",
  "Gracias por las conversaciones y por tu buena energía",
  "Hablar contigo siempre me deja de buen ánimo",
  "Ojalá este año te devuelva todo lo bueno que das",
  "Así que prepárate… todavía falta lo mejor 🎁",
];
const REPLIES: Record<string, string> = {
  "💗": "Qué lindo detalle, gracias",
  "😭": "Me hiciste sonreír",
  "🥳": "¡A celebrar todo el día!",
  "🎂": "Guárdame un pedazo",
  "🫶": "Gracias por existir",
};
const AUTO = ["Awww, qué lindo 🥹", "Jajaja qué tierno", "Qué amable eres 💗", "Ya quiero mi pastel 🎂", "Gracias, de verdad ✨"];
const REACTS = ["💗", "😭", "🥳", "🎂", "🫶"];

type Float = { id: number; e: string; x: number };
let fid = 0;

export default function Mensajes() {
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  const [run, setRun] = useState(0);
  const [replies, setReplies] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [floats, setFloats] = useState<Float[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const done = shown >= MSGS.length;

  useEffect(() => {
    const timers: number[] = [];
    let t = 700;
    MSGS.forEach((m, i) => {
      timers.push(window.setTimeout(() => setTyping(true), t));
      t += 800 + m.length * 22;
      timers.push(window.setTimeout(() => { setTyping(false); setShown(i + 1); }, t));
      t += 450;
    });
    return () => timers.forEach(clearTimeout);
  }, [run]);

  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" });
  }, [shown, typing, replies]);

  function sendDraft(ev: React.FormEvent) {
    ev.preventDefault();
    const t = draft.trim();
    if (!t) return;
    setDraft("");
    sfx.sparkle();
    setReplies((r) => [...r, t]);
    setTimeout(() => setReplies((r) => [...r, AUTO[Math.floor(Math.random() * AUTO.length)]]), 1100);
  }

  function sendReaction(e: string) {
    sfx.sparkle();
    setReplies((r) => [...r, REPLIES[e]]);
    const id = fid++;
    const f: Float = { id, e, x: 10 + ((id * 37) % 80) };
    setFloats((x) => [...x, f]);
    setTimeout(() => setFloats((x) => x.filter((y) => y.id !== f.id)), 1800);
  }

  return (
    <PageShell palette={["#ffb3cf", "#ffd0e0", "#f2b8ff"]} particles="hearts" ready={done && !draft} hint="Escribiendo…" autoDelay={9000}>
      <Reveal><Eyebrow n="04">Mensajes</Eyebrow></Reveal>
      <SplitTitle text="Te escribí algo" className="text-5xl sm:text-6xl" />

      <Reveal delay={0.2} className="relative mt-2 w-full max-w-sm">
        <div className="glass relative overflow-hidden rounded-[2rem]">
          <div className="flex items-center gap-3 border-b border-[#ff3d8b]/15 bg-white/50 px-4 py-3 text-left">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#ff9ac6] to-[#ff3d8b]">
              <HeartIcon className="h-5 w-5" color="#fff" />
            </span>
            <div>
              <p className="font-semibold leading-tight text-[#3b0a22]">Rubelia</p>
              <p className="text-xs text-[#3b0a22]/55">{typing ? "recibiendo mensaje…" : "en línea"}</p>
            </div>
          </div>

          <div ref={box} className="flex h-[340px] flex-col gap-2 overflow-y-auto p-3">
            {MSGS.slice(0, shown).map((m, i) => (
              <div key={i} className="msg-in max-w-[85%] self-end rounded-2xl rounded-br-md bg-gradient-to-br from-[#ff7eb6] to-[#ff2d7a] px-3.5 py-2 text-left text-[15px] font-medium text-white shadow-[0_8px_20px_rgba(255,45,122,.25)]">
                {m}
              </div>
            ))}
            {replies.map((r, i) => (
              <div key={`r${i}`} className="msg-in max-w-[85%] self-start rounded-2xl rounded-bl-md bg-white/90 px-3.5 py-2 text-left text-[15px] font-medium text-[#3b0a22] shadow">
                {r}
              </div>
            ))}
            {typing && (
              <div className="msg-in flex gap-1 self-end rounded-2xl rounded-br-md bg-white/80 px-4 py-3 shadow">
                {[0, 1, 2].map((d) => <span key={d} className="dot h-2 w-2 rounded-full bg-[#ff3d8b]" style={{ animationDelay: `${d * 0.15}s` }} />)}
              </div>
            )}
          </div>

          {floats.map((f) => (
            <span key={f.id} className="float-up pointer-events-none absolute bottom-16 text-4xl" style={{ left: `${f.x}%` }}>{f.e}</span>
          ))}

          {done && (
            <form onSubmit={sendDraft} className="flex gap-2 border-t border-[#ff3d8b]/15 bg-white/50 px-3 pt-2.5">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Escribe algo lindo…"
                className="min-w-0 flex-1 rounded-full bg-white/80 px-4 py-2 text-sm text-[#3b0a22] outline-none ring-1 ring-[#ff3d8b]/20 focus:ring-[#ff3d8b]"
              />
              <button aria-label="Enviar" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff3d8b] text-white"><Send size={16} /></button>
            </form>
          )}
          <div className="flex items-center justify-center gap-2 px-3 py-2.5">
            {done ? (
              REACTS.map((e) => (
                <button key={e} onClick={() => sendReaction(e)} className="text-3xl transition hover:scale-125 active:scale-90">{e}</button>
              ))
            ) : (
              <span className="flex items-center gap-2 text-sm text-[#3b0a22]/50"><Heart size={14} /> Escribiendo…</span>
            )}
          </div>
        </div>
      </Reveal>

      {done && (
        <button onClick={() => { setShown(0); setTyping(false); setReplies([]); setRun((r) => r + 1); }} className="soft inline-flex items-center gap-1 text-sm font-semibold underline">
          <RotateCcw size={14} /> Ver otra vez
        </button>
      )}
    </PageShell>
  );
}
