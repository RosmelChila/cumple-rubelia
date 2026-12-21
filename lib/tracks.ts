// Una canción por escena (videos de YouTube que se reproducen en el mini reproductor).
// - ids: ID del video (lo que va después de "watch?v="); si el primero falla, prueba el siguiente.
// - start: segundo desde el que empieza, para saltarse la intro e ir directo a lo bueno.
export const SCENES: Record<string, { title: string; ids: string[]; start?: number }> = {
  "/": { title: "Avicii - Levels", ids: ["_ovdm2yX4MA", "wDuoOapZ9Z0"], start: 30 },
  "/pastel": { title: "Happy Birthday (DJ remix)", ids: ["IhA4r9peGXE", "log1X3KKOiE", "S_hKU7tsdFc"], start: 4 },
  "/globos": { title: "Calvin Harris - Summer", ids: ["ebXbLfLACGM", "McEoTIqoRKk"], start: 28 },
  "/mensajes": { title: "Lost Frequencies - Are You With Me", ids: ["VjHMDlAPMUw", "SmVGZdLVVhc"], start: 20 },
  "/carta": { title: "Lost Frequencies - Are You With Me", ids: ["VjHMDlAPMUw", "SmVGZdLVVhc"], start: 105 },
  "/deseos": { title: "Swedish House Mafia - Don't You Worry Child (Radio Edit)", ids: ["vRqbSgp8w38", "1y6smkh6c-0"], start: 20 },
};
