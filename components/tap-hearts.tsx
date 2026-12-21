"use client";

import { useEffect, useRef } from "react";

const HEART = "M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11Z";
const STAR = "m12 2 2.9 6.6 7.1.7-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.3l7.1-.7L12 2Z";
const SHAPES: [string, string][] = [
  [HEART, "#ff3d8b"], [HEART, "#ff7eb6"], [HEART, "#ffb3d1"], [STAR, "#ffd166"], [STAR, "#ffffff"],
];

// Cada toque en la pantalla suelta corazoncitos y estrellas que suben
export function TapHearts() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a,button,input,canvas,iframe")) return;
      if (box.current && box.current.childElementCount > 14) return;
      for (let k = 0; k < 3; k++) {
        const [d, color] = SHAPES[Math.floor(Math.random() * SHAPES.length)];
        const size = 16 + Math.random() * 14;
        const el = document.createElement("div");
        el.innerHTML = `<svg viewBox="0 0 24 24" width="${size}" height="${size}" style="display:block"><path d="${d}" fill="${color}"/></svg>`;
        el.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;pointer-events:none;z-index:50;line-height:0;will-change:transform,opacity`;
        box.current?.appendChild(el);
        const dx = (Math.random() - 0.5) * 120;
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
