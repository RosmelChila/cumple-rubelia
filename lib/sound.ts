// Sin efectos sintetizados: solo suena la banda sonora real (ver lib/tracks.ts).
// Se mantiene este objeto para que las escenas puedan llamar sfx.* sin cambios.
import { soundtrack } from "./soundtrack";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const noop = (..._args: unknown[]) => {};

export const sfx = {
  setMuted: (m: boolean) => soundtrack.setMuted(m),
  unlock: () => soundtrack.start(),
  // la escena del pastel espera ~14 s antes de apagar las velitas
  birthday: () => Promise.resolve(14),
  stopBirthday: noop,
  musicStart: noop,
  msg: noop, boom: noop, crackle: noop, rumble: noop, star: noop, click: noop, whoosh: noop,
  pop: noop, blow: noop, flip: noop, chime: noop, sparkle: noop, fanfare: noop,
};
