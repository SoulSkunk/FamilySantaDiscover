import confetti from "canvas-confetti";

/** Pluie de confettis ; `emojis` en fait des formes personnalisées. */
export function fete({ couleurs, emojis, salves = 5, feu = false } = {}) {
  // OffscreenCanvas manque avant iPadOS 16.4 : on garde alors les confettis simples.
  const shapes = typeof OffscreenCanvas === "undefined" ? null : emojis?.map((text) => confetti.shapeFromText({ text, scalar: 3 }));
  const minuteurs = [];
  for (let i = 0; i < salves; i++) {
    minuteurs.push(setTimeout(() => {
      const origin = { x: 0.15 + Math.random() * 0.7, y: feu ? 0.15 + Math.random() * 0.35 : 0.6 };
      confetti({
        particleCount: feu ? 90 : 45, spread: feu ? 360 : 100, startVelocity: feu ? 28 : 45,
        gravity: feu ? 0.6 : 1, ticks: feu ? 130 : 200, origin, colors: couleurs, disableForReducedMotion: true,
      });
      if (shapes) confetti({ particleCount: 12, spread: 120, startVelocity: 38, scalar: 3, shapes, origin, disableForReducedMotion: true });
    }, i * (feu ? 420 : 350)));
  }
  return () => minuteurs.forEach(clearTimeout);
}
