import { SCENES } from "./tracks";

type YTPlayer = {
  setVolume(n: number): void;
  mute(): void;
  unMute(): void;
  loadVideoById(o: { videoId: string; startSeconds?: number }): void;
  playVideo(): void;
};
type YTNamespace = { Player: new (el: HTMLElement, opts: unknown) => YTPlayer };
declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const VOLUME = 75;
let player: YTPlayer | null = null;
let started = false;
let booted = false;
let muted = false;
let host: HTMLElement | null = null;
let want = "/";
let playing = "";
let tryIdx = 0;
let fadeToken = 0;

function fade(to: number, ms: number, done?: () => void) {
  const token = ++fadeToken;
  const p = player;
  if (!p) return done?.();
  const steps = Math.max(1, Math.round(ms / 50));
  let i = 0;
  const from = to === 0 ? VOLUME : 0;
  const iv = setInterval(() => {
    if (token !== fadeToken) return clearInterval(iv);
    i++;
    p.setVolume(Math.round(from + ((to - from) * i) / steps));
    if (i >= steps) { clearInterval(iv); done?.(); }
  }, 50);
}

function load() {
  const sc = SCENES[want];
  if (!player || !sc) return;
  const id = sc.ids[tryIdx];
  if (!id) return;
  player.loadVideoById({ videoId: id, startSeconds: sc.start ?? 0 });
  player.playVideo();
}

// silenciado hasta el primer toque del usuario, o si él lo silencia
function sync() {
  if (!player) return;
  if (!started || muted) player.mute();
  else { player.unMute(); player.setVolume(VOLUME); player.playVideo(); }
}

// cambia a la canción de la escena con un fundido
function switchScene() {
  if (!player || playing === want) return;
  playing = want;
  tryIdx = 0;
  fade(0, 250, () => { load(); fade(VOLUME, 700); });
}

export const soundtrack = {
  isStarted: () => started,
  attach(el: HTMLElement) { host = el; },
  setMuted(m: boolean) {
    muted = m;
    sync();
  },
  play(path: string) {
    want = path;
    switchScene();
  },
  // Carga el reproductor al abrir la página: arranca en silencio (eso sí lo permiten los navegadores).
  boot() {
    if (booted || !host) return;
    booted = true;
    const create = () => {
      const mount = document.createElement("div");
      host!.appendChild(mount);
      new window.YT!.Player(mount, {
        width: "100%",
        height: "100%",
        playerVars: { autoplay: 1, mute: 1, controls: 1, playsinline: 1, rel: 0, modestbranding: 1 },
        events: {
          onReady: (e: { target: YTPlayer }) => {
            player = e.target;
            player.mute();
            player.setVolume(VOLUME);
            playing = want;
            tryIdx = 0;
            load();
            sync();
          },
          // si el video no se puede reproducir, prueba la siguiente opción de la escena
          onError: () => { tryIdx++; load(); },
          // al terminar, se repite la canción de la escena
          onStateChange: (e: { data: number }) => { if (e.data === 0) load(); },
        },
      });
    };
    if (window.YT?.Player) return create();
    window.onYouTubeIframeAPIReady = create;
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(s);
  },
  // Con el primer toque del usuario se quita el silencio (los navegadores no dejan sonar antes).
  start() {
    if (started) return;
    started = true;
    this.boot();
    sync();
  },
};
