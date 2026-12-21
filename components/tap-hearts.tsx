"use client";

import { useEffect, useRef } from "react";

const ICONS = ["💗", "💖", "✨", "🌸", "💕", "⭐"];

// Cada toque en la pantalla suelta corazoncitos que suben
export function TapHearts() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a,button,input,canvas,iframe")) return;
      if (box.current && box.current.childElementCount > 14) return;
      const n = 3;
      for (let k = 0; k < n; k++) {
        const el = document.createElement("span");
        el.textContent = ICONS[Math.floor(Math.random() * ICONS.length)];
        const dx = (Math.random() - 0.5) * 120;
        el.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;font-size:${18 + Math.random() * 16}px;pointer-events:none;z-index:50;transform:translate(-50%,-50%)`;
        box.current?.appendChild(el);
        el.animate(
          [
            { transform: "translate(-50%,-50%) scale(.4)", opacity: 1 },
            { transform: `translate(calc(-50% + ${dx}px), -120px) scale(1.2)`, opacity: 0 },
          ],
          { duration: 900 + Math.random() * 500, easing: "cubic-bezier(.2,.8,.3,1)" }
        ).onfinish = () => el.remove();
      }
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);
  return <div ref={box} aria-hidden />;
}
