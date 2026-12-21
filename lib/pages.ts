import { Cake, Gift, Mail, MessageCircle, PartyPopper, Sparkles } from "lucide-react";

export const PAGES = [
  { href: "/", label: "Regalo", icon: Gift, enter: "t-circle" },
  { href: "/pastel", label: "Pastel", icon: Cake, enter: "t-circle" },
  { href: "/globos", label: "Globos", icon: PartyPopper, enter: "t-wipe-up" },
  { href: "/mensajes", label: "Mensajes", icon: MessageCircle, enter: "t-wipe-side" },
  { href: "/carta", label: "Carta", icon: Mail, enter: "t-zoom-in" },
  { href: "/deseos", label: "Final", icon: Sparkles, enter: "t-curtain" },
];

export function indexOfPath(path: string) {
  const i = PAGES.findIndex((p) => p.href === path);
  return i === -1 ? 0 : i;
}

// Cada escena nueva entra con su propia transición; al volver atrás, un fundido limpio.
export function transitionTo(from: number, to: number) {
  return to > from ? PAGES[to].enter : "nav-back";
}
