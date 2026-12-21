// Ilustraciones SVG propias, en tonos rosados, con animaciones suaves.

/* ───────────── Iconos sueltos ───────────── */
export function HeartIcon({ className = "", color = "#ff3d8b" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11Z" fill={color} />
    </svg>
  );
}
export function StarIcon({ className = "", color = "#ffd166" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="m12 2 2.9 6.6 7.1.7-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.3l7.1-.7L12 2Z" fill={color} />
    </svg>
  );
}

/* ───────────── Regalo ───────────── */
export function GiftBox({ open = false, className = "" }: { open?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 240 272" className={className} fill="none" aria-hidden>
      <defs>
        <linearGradient id="gb-box" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff9ac6" />
          <stop offset="1" stopColor="#e8226f" />
        </linearGradient>
        <linearGradient id="gb-lid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffb3d1" />
          <stop offset="1" stopColor="#f2437f" />
        </linearGradient>
        <linearGradient id="gb-rib" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffe8f1" />
          <stop offset=".5" stopColor="#fff" />
          <stop offset="1" stopColor="#ffd0e3" />
        </linearGradient>
        <radialGradient id="gb-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fffbe6" />
          <stop offset="1" stopColor="#ffd166" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="120" cy="258" rx="92" ry="9" fill="#3b0a22" opacity=".16" />
      <rect x="36" y="134" width="168" height="122" rx="12" fill="url(#gb-box)" />
      <rect x="36" y="134" width="84" height="122" rx="12" fill="#fff" opacity=".08" />
      <rect x="104" y="134" width="32" height="122" fill="url(#gb-rib)" />
      {open && <ellipse cx="120" cy="130" rx="86" ry="40" fill="url(#gb-glow)" />}
      <g className={open ? "lid-fly" : ""}>
        <rect x="26" y="100" width="188" height="42" rx="10" fill="url(#gb-lid)" />
        <rect x="104" y="100" width="32" height="42" fill="url(#gb-rib)" />
        <path d="M120 100 C66 38 30 86 98 104Z" fill="url(#gb-rib)" />
        <path d="M120 100 C174 38 210 86 142 104Z" fill="url(#gb-rib)" />
        <path d="M112 98 C84 66 62 86 98 100Z" fill="#ffc9de" opacity=".7" />
        <path d="M128 98 C156 66 178 86 142 100Z" fill="#ffc9de" opacity=".7" />
        <path d="M114 102 L94 142 L110 134 L120 146Z" fill="url(#gb-rib)" />
        <path d="M126 102 L146 142 L130 134 L120 146Z" fill="url(#gb-rib)" />
        <ellipse cx="120" cy="100" rx="14" ry="12" fill="#ffd7e7" />
        <ellipse cx="116" cy="97" rx="5" ry="4" fill="#fff" opacity=".8" />
      </g>
    </svg>
  );
}

/* ───────────── Pastel con velitas ───────────── */
function scallop(x0: number, x1: number, y: number, r: number) {
  const n = Math.round((x1 - x0) / (2 * r));
  const w = (x1 - x0) / n;
  let d = `M${x0} ${y - 10} L${x0} ${y}`;
  for (let i = 0; i < n; i++) d += ` a${w / 2} ${r} 0 0 0 ${w} 0`;
  return d + ` L${x1} ${y - 10}Z`;
}
const CANDLE_X = [100, 130, 160, 190, 220];
const CANDLE_C = ["#ff9ac6", "#ffd166", "#7dd3fc", "#c4a1ff", "#86efac"];
const SPRINKLES = [[48, 268, "#ffd166"], [90, 282, "#7dd3fc"], [140, 272, "#fff"], [196, 286, "#c4a1ff"], [246, 270, "#ffd166"], [270, 290, "#fff"], [112, 298, "#ffd166"], [222, 300, "#7dd3fc"], [80, 216, "#ff3d8b"], [150, 224, "#c4a1ff"], [214, 212, "#ff3d8b"], [128, 168, "#fff"], [186, 160, "#ff3d8b"]] as const;

export function CakeSvg({
  lit,
  smoke,
  glow = false,
  onBlow,
  className = "",
}: {
  lit: boolean[];
  smoke: number[];
  glow?: boolean;
  onBlow: (i: number) => void;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 320 330" className={className} fill="none">
      <defs>
        <linearGradient id="ck-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd9ea" /><stop offset="1" stopColor="#ff9ac6" /></linearGradient>
        <linearGradient id="ck-mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff7ee" /><stop offset="1" stopColor="#ffd9c2" /></linearGradient>
        <linearGradient id="ck-bot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8fc0" /><stop offset="1" stopColor="#ff2d7a" /></linearGradient>
        <radialGradient id="ck-fl" cx="50%" cy="70%" r="60%"><stop offset="0" stopColor="#fffbe0" /><stop offset=".45" stopColor="#ffd166" /><stop offset="1" stopColor="#ff5a36" /></radialGradient>
      </defs>
      <ellipse cx="160" cy="320" rx="152" ry="12" fill="#fff" opacity=".9" />
      <ellipse cx="160" cy="322" rx="152" ry="10" fill="#3b0a22" opacity=".12" />
      <rect x="28" y="252" width="264" height="66" rx="18" fill="url(#ck-bot)" />
      <path d={scallop(28, 292, 252, 10)} fill="#fff" />
      <rect x="58" y="192" width="204" height="66" rx="16" fill="url(#ck-mid)" />
      <path d={scallop(58, 262, 192, 9)} fill="#ffb3d1" />
      <rect x="90" y="142" width="140" height="56" rx="14" fill="url(#ck-top)" />
      <path d={scallop(90, 230, 142, 8)} fill="#fff" />
      {SPRINKLES.map(([x, y, c], i) => (
        <rect key={i} x={x} y={y} width="7" height="3" rx="1.5" fill={c} transform={`rotate(${(i * 37) % 90} ${x} ${y})`} />
      ))}
      {CANDLE_X.map((cx, i) => (
        <g key={i}>
          {glow && lit[i] && <circle cx={cx} cy="74" r="30" fill="#ffb347" opacity=".25" />}
          <rect x={cx - 4.5} y="96" width="9" height="48" rx="3" fill={CANDLE_C[i]} />
          <path d={`M${cx - 4.5} 108 L${cx + 4.5} 104 M${cx - 4.5} 120 L${cx + 4.5} 116 M${cx - 4.5} 132 L${cx + 4.5} 128`} stroke="#fff" strokeOpacity=".7" strokeWidth="2.5" />
          <path d={`M${cx} 96 L${cx} 90`} stroke="#4a2a2a" strokeWidth="2" strokeLinecap="round" />
          {lit[i] && (
            <g transform={`translate(${cx - 10} 56)`}>
              <path className="flame" d="M10 0 C11 8 19 12 19 22 A9 9 0 0 1 1 22 C1 12 9 8 10 0Z" fill="url(#ck-fl)" />
              <ellipse cx="10" cy="24" rx="3.4" ry="5" fill="#fff" opacity=".75" />
            </g>
          )}
          {smoke.includes(i) &&
            [0, 1, 2].map((k) => (
              <circle key={k} className="puff" cx={cx} cy={84 - k * 6} r="5" fill="#fff" opacity=".7" style={{ ["--px" as string]: `${(k - 1) * 10}px`, animationDelay: `${k * 0.12}s` }} />
            ))}
          <rect x={cx - 15} y="40" width="30" height="110" fill="transparent" role="button" aria-label={`Velita ${i + 1}`} style={{ cursor: "pointer" }} onClick={() => onBlow(i)} />
        </g>
      ))}
    </svg>
  );
}

/* ───────────── Globo ───────────── */
export function BalloonSvg({ color, className = "" }: { color: string; className?: string }) {
  return (
    <svg viewBox="0 0 64 120" className={className} fill="none" aria-hidden style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id={`bl-${color.slice(1)}`} cx="34%" cy="28%" r="75%">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset=".35" stopColor={color} />
          <stop offset="1" stopColor={color} stopOpacity=".78" />
        </radialGradient>
      </defs>
      <path d="M32 3 C55 3 62 28 57 48 C52 67 40 78 32 80 C24 78 12 67 7 48 C2 28 9 3 32 3Z" fill={`url(#bl-${color.slice(1)})`} style={{ filter: `drop-shadow(0 8px 14px ${color}66)` }} />
      <ellipse cx="21" cy="24" rx="6" ry="11" fill="#fff" opacity=".45" transform="rotate(18 21 24)" />
      <path d="M32 80 L27 88 L37 88Z" fill={color} />
      <path d="M32 88 C26 98 38 106 32 118" stroke="#3b0a22" strokeOpacity=".35" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/* ───────────── Paisaje de aventura (noche rosada) ───────────── */
function Pine({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -38 L11 -16 L5 -16 L15 4 L-15 4 L-5 -16 L-11 -16Z" fill="#240516" />
      <rect x="-2" y="4" width="4" height="6" fill="#170310" />
    </g>
  );
}
const STARS = [[30, 22], [70, 48], [122, 16], [168, 40], [210, 12], [262, 34], [300, 18], [340, 52], [380, 28], [150, 70], [236, 66]] as const;

export function Adventure({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <defs>
        <radialGradient id="ad-moon" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff" stopOpacity=".9" /><stop offset="1" stopColor="#ff9ec7" stopOpacity="0" /></radialGradient>
        <linearGradient id="ad-far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a02163" /><stop offset="1" stopColor="#5a0f35" /></linearGradient>
        <linearGradient id="ad-mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6d1745" /><stop offset="1" stopColor="#3a0824" /></linearGradient>
        <radialGradient id="ad-fire" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ffd166" stopOpacity=".6" /><stop offset="1" stopColor="#ff8a5c" stopOpacity="0" /></radialGradient>
      </defs>
      {STARS.map(([x, y], i) => (
        <circle key={i} className="twinkle" cx={x} cy={y} r={i % 3 === 0 ? 1.6 : 1.1} fill="#fff" style={{ animationDelay: `${(i * 0.37) % 3}s` }} />
      ))}
      <circle cx="338" cy="44" r="46" fill="url(#ad-moon)" />
      <circle cx="338" cy="44" r="17" fill="#fff4f8" />
      <circle cx="333" cy="40" r="3.5" fill="#ffd9ea" />
      {/* globo aerostático */}
      <g className="hot-air">
        <g transform="translate(84 62)">
          <path d="M0 -34 C24 -34 30 -8 18 12 C14 20 6 24 0 24 C-6 24 -14 20 -18 12 C-30 -8 -24 -34 0 -34Z" fill="#ff7eb6" />
          <path d="M0 -34 C10 -34 14 -8 8 24 L0 24 L-8 24 C-14 -8 -10 -34 0 -34Z" fill="#fff" opacity=".85" />
          <path d="M-4 -34 C-12 -20 -14 4 -8 24 L-2 24 C-8 4 -6 -20 4 -34Z" fill="#ff3d8b" opacity=".9" />
          <path d="M-9 22 L-6 38 M9 22 L6 38" stroke="#fff" strokeOpacity=".7" />
          <rect x="-8" y="38" width="16" height="10" rx="2" fill="#a05a3a" />
        </g>
      </g>
      <g className="drift-slow">
        <path d="M-20 220 L-20 120 L30 70 L72 112 L130 50 L196 124 L250 80 L318 128 L370 84 L420 120 L420 220Z" fill="url(#ad-far)" />
        <path d="M130 50 L116 70 L124 66 L132 76 L140 66 L148 70Z M30 70 L18 86 L26 82 L32 90 L40 82 L46 86Z M370 84 L358 98 L366 95 L371 102 L378 95 L384 98Z M250 80 L238 96 L246 92 L252 100 L259 92 L264 96Z" fill="#fff" opacity=".85" />
      </g>
      <path d="M-10 220 L-10 150 Q50 128 120 154 T250 148 T420 140 L420 220Z" fill="url(#ad-mid)" />
      <Pine x={24} y={158} s={1.1} />
      <Pine x={48} y={162} s={0.8} />
      <Pine x={96} y={160} s={1} />
      <Pine x={350} y={152} s={1.2} />
      <Pine x={380} y={156} s={0.9} />
      <path d="M-10 220 L-10 178 Q60 160 140 180 T290 176 T420 170 L420 220Z" fill="#240516" />
      {/* carpa con luz */}
      <path d="M262 190 L296 142 L330 190Z" fill="#ff7eb6" />
      <path d="M262 190 L296 142 L296 190Z" fill="#fff" opacity=".18" />
      <path d="M286 190 L296 164 L306 190Z" fill="#ffd166" />
      <path d="M296 142 L296 130" stroke="#fff" strokeWidth="2" />
      <path d="M296 130 L310 135 L296 140Z" fill="#ffd166" />
      {/* fogata */}
      <circle cx="226" cy="186" r="26" fill="url(#ad-fire)" />
      <rect x="214" y="190" width="24" height="5" rx="2.5" fill="#6b3a24" />
      <path className="fire" d="M226 192 Q214 178 222 160 Q225 172 232 166 Q240 180 226 192Z" fill="#ff8a5c" />
      <path className="fire" d="M226 192 Q220 182 226 172 Q232 182 226 192Z" fill="#ffe08a" />
    </svg>
  );
}

/* ───────────── Gatito con rosa ───────────── */
export function CatRose({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 170" className={className} fill="none" aria-hidden>
      <defs>
        <linearGradient id="ct-fur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffaf3" />
          <stop offset="1" stopColor="#ffe3cf" />
        </linearGradient>
        <radialGradient id="ct-rose" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#ff5c8a" />
          <stop offset="1" stopColor="#c8103f" />
        </radialGradient>
      </defs>
      <ellipse cx="72" cy="164" rx="44" ry="5" fill="#3b0a22" opacity=".18" />
      {/* cola */}
      <path className="tail" d="M104 140 Q146 134 138 98 Q136 88 128 94" stroke="#ffe3cf" strokeWidth="11" strokeLinecap="round" />
      {/* cuerpo */}
      <ellipse cx="70" cy="132" rx="38" ry="32" fill="url(#ct-fur)" />
      <ellipse cx="70" cy="140" rx="22" ry="22" fill="#fff" opacity=".7" />
      <rect className="leg-a" x="44" y="154" width="18" height="10" rx="5" fill="#fff4ea" />
      <rect className="leg-b" x="78" y="154" width="18" height="10" rx="5" fill="#fff4ea" />
      {/* orejas */}
      <path d="M38 52 L40 20 L64 40Z" fill="url(#ct-fur)" />
      <path d="M102 52 L100 20 L76 40Z" fill="url(#ct-fur)" />
      <path d="M43 44 L44 29 L56 39Z" fill="#ffb3c9" />
      <path d="M97 44 L96 29 L84 39Z" fill="#ffb3c9" />
      {/* cabeza */}
      <ellipse cx="70" cy="70" rx="38" ry="33" fill="url(#ct-fur)" />
      <path d="M58 40 Q70 46 82 40" stroke="#f3b48a" strokeWidth="5" strokeLinecap="round" opacity=".7" />
      <ellipse cx="50" cy="82" rx="6" ry="4" fill="#ffa6c4" opacity=".6" />
      <ellipse cx="90" cy="82" rx="6" ry="4" fill="#ffa6c4" opacity=".6" />
      <ellipse className="blink-eye" cx="55" cy="70" rx="4" ry="6" fill="#3b0a22" />
      <ellipse className="blink-eye" cx="85" cy="70" rx="4" ry="6" fill="#3b0a22" />
      <circle cx="56.3" cy="67.5" r="1.6" fill="#fff" />
      <circle cx="86.3" cy="67.5" r="1.6" fill="#fff" />
      <path d="M66 80 L74 80 L70 85Z" fill="#ff7eb6" />
      <path d="M70 85 Q66 91 61 88 M70 85 Q74 91 79 88" stroke="#3b0a22" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M34 78 L18 74 M34 84 L18 87 M106 78 L122 74 M106 84 L122 87" stroke="#3b0a22" strokeOpacity=".4" strokeWidth="1.6" strokeLinecap="round" />
      {/* brazo con la rosa */}
      <g className="offer">
        <path d="M92 124 Q114 118 118 94" stroke="#fff4ea" strokeWidth="13" strokeLinecap="round" />
        <path d="M118 150 L118 92" stroke="#2f9e5b" strokeWidth="4" strokeLinecap="round" />
        <path d="M118 128 Q104 122 102 112 Q114 112 118 124Z" fill="#37b36b" />
        <path d="M118 118 Q132 114 134 104 Q122 104 118 114Z" fill="#37b36b" />
        <circle cx="118" cy="80" r="15" fill="url(#ct-rose)" />
        <path d="M118 80 m-9 2 a9 9 0 0 1 14 -8 M118 80 m6 -2 a6 6 0 0 1 -9 6 M118 80 m-3 -2 a3 3 0 0 1 5 2" stroke="#ff9db8" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="116" cy="130" rx="7" ry="6" fill="#fff4ea" />
      </g>
    </svg>
  );
}
