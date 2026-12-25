// Tous les sons passent par WebAudio : sur iPad, c'est le seul moyen de jouer un son
// plus tard sans nouvel appui, une fois le contexte débloqué par le premier bouton.
import { media } from "./medias";

let ctx;
let sortie;
let bruitBlanc;
const tampons = {};

export function debloquer() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    // Sans ça, le mode silencieux de l'iPad coupe tout.
    if (navigator.audioSession) navigator.audioSession.type = "playback";
    ctx = new AC();
    sortie = ctx.createDynamicsCompressor();
    sortie.connect(ctx.destination);
    bruitBlanc = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = bruitBlanc.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state !== "running") ctx.resume().catch(() => {});
}

function charger(url) {
  tampons[url] ??= fetch(url)
    .then((r) => {
      if (!r.ok) throw new Error(`${url} : ${r.status}`);
      return r.arrayBuffer();
    })
    .then((b) => ctx.decodeAudioData(b));
  return tampons[url];
}

// --- petites briques de synthèse ---
function enveloppe(bus, t, duree, volume) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(volume, t + Math.min(0.015, duree / 4));
  g.gain.exponentialRampToValueAtTime(0.0001, t + duree);
  g.connect(bus);
  return g;
}
function note(bus, quand, f, duree, { vers = f, type = "sine", v = 0.3 } = {}) {
  const t = ctx.currentTime + quand;
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(vers, t + duree);
  o.connect(enveloppe(bus, t, duree, v));
  o.start(t);
  o.stop(t + duree + 0.05);
}
function souffle(bus, quand, duree, f, { type = "bandpass", v = 0.4, q = 1, vers = f } = {}) {
  const t = ctx.currentTime + quand;
  const s = ctx.createBufferSource();
  s.buffer = bruitBlanc;
  s.loop = true;
  const filtre = ctx.createBiquadFilter();
  filtre.type = type;
  filtre.Q.value = q;
  filtre.frequency.setValueAtTime(f, t);
  filtre.frequency.exponentialRampToValueAtTime(vers, t + duree);
  s.connect(filtre).connect(enveloppe(bus, t, duree, v));
  s.start(t, Math.random());
  s.stop(t + duree + 0.05);
}

const kick = (b, t) => note(b, t, 150, 0.22, { vers: 42, v: 0.8 });
const caisse = (b, t) => souffle(b, t, 0.12, 1800, { v: 0.4 });

// Bruitages de secours : joués seulement si aucun fichier du même nom n'existe.
const synthese = {
  pop: (b) => note(b, 0, 420, 0.1, { vers: 880, v: 0.25 }),
  bon: (b) => [523, 659, 784].forEach((f, i) => note(b, i * 0.08, f, 0.22, { type: "triangle" })),
  faux: (b) => { note(b, 0, 210, 0.2, { type: "square", v: 0.12 }); note(b, 0.18, 150, 0.35, { type: "square", v: 0.12 }); },
  victoire: (b) => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => note(b, i * 0.13, f, 0.4, { type: "triangle", v: 0.28 })),
  vent: (b) => souffle(b, 0, 0.9, 400, { vers: 1600, v: 0.18 }),
  frotte: (b) => souffle(b, 0, 0.12, 2600, { v: 0.12 }),
  aboie: (b) => [0, 0.2].forEach((t) => { note(b, t, 900, 0.11, { vers: 480, type: "sawtooth", v: 0.22 }); souffle(b, t, 0.08, 1400, { v: 0.2 }); }),
  couine: (b) => note(b, 0, 1200, 0.35, { vers: 600, type: "triangle", v: 0.18 }),
  miaou: (b) => { note(b, 0, 520, 0.18, { vers: 980, type: "triangle", v: 0.25 }); note(b, 0.17, 980, 0.36, { vers: 460, type: "triangle", v: 0.25 }); },
  croque: (b) => [0, 0.12, 0.24].forEach((t) => souffle(b, t, 0.08, 1200, { v: 0.45 })),
  applaudit: (b) => { for (let i = 0; i < 9; i++) souffle(b, i * 0.11, 0.06, 1500 + Math.random() * 700, { v: 0.5 }); },
  roule: (b) => note(b, 0, 60, 2.2, { vers: 95, type: "triangle", v: 0.6 }),
  effort: (b) => note(b, 0, 180, 0.12, { vers: 320, v: 0.25 }),
  zen: (b) => [392, 588, 784].forEach((f, i) => note(b, i * 0.25, f, 2.4, { v: 0.2 })),
  "quentin-parfum": (b) => [0, 0.45, 0.9].forEach((t) => souffle(b, t, 0.3, 6500, { type: "highpass", v: 0.5 })),
  "quentin-toreup": (b) => {
    for (let m = 0; m < 2; m++) {
      const t = m * 1.75;
      [0, 0.66, 1.1].forEach((x) => note(b, t + x, 62, 0.5, { vers: 44, v: 0.8 }));
      [0.44, 1.32].forEach((x) => caisse(b, t + x));
      for (let i = 0; i < 16; i++) souffle(b, t + i * 0.11, 0.04, 8000, { type: "highpass", v: 0.13 });
    }
  },
  "quentin-shatta": (b) => {
    for (let m = 0; m < 4; m++) {
      const t = m * 0.96;
      [0, 0.24, 0.48, 0.72].forEach((x) => kick(b, t + x));
      [0.18, 0.42, 0.66, 0.84].forEach((x) => caisse(b, t + x));
      [0, 0.36, 0.72].forEach((x) => note(b, t + x, 98, 0.2, { type: "square", v: 0.12 }));
    }
  },
  "quentin-vomi": (b) => { note(b, 0, 190, 0.5, { vers: 80, type: "sawtooth", v: 0.2 }); souffle(b, 0.35, 0.8, 600, { vers: 200, v: 0.5 }); },
  "quentin-eau": (b) => { for (let i = 0; i < 6; i++) note(b, i * 0.22, 500 + Math.random() * 500, 0.12, { vers: 1400, v: 0.2 }); },
  "quentin-verres": (b) => [0, 0.25, 0.4].forEach((t, i) => note(b, t, 2100 + i * 260, 0.5, { v: 0.2 })),
  coq: (b) => {
    [[0, 520, 700, 0.16], [0.2, 620, 760, 0.14], [0.38, 700, 1080, 0.3], [0.68, 1080, 560, 0.75]].forEach(([t, f, vers, d]) => {
      note(b, t, f, d, { vers, type: "sawtooth", v: 0.2 });
      note(b, t, f * 2, d, { vers: vers * 2, type: "triangle", v: 0.08 });
    });
  },
  tir: (b) => { souffle(b, 0, 0.22, 2400, { type: "lowpass", vers: 200, v: 0.9 }); note(b, 0, 180, 0.12, { vers: 40, v: 0.8 }); },
  tic: (b) => note(b, 0, 1400, 0.03, { type: "square", v: 0.08 }),
  jackpot: (b) => { for (let i = 0; i < 14; i++) note(b, i * 0.07, i % 2 ? 1319 : 1047, 0.12, { type: "square", v: 0.12 }); },
  tousse: (b) => [0, 0.3].forEach((t) => souffle(b, t, 0.2, 700, { v: 0.6 })),
  "feu-artifice": (b) => {
    for (let i = 0; i < 5; i++) {
      note(b, i * 0.6, 500, 0.35, { vers: 1700, v: 0.07 });
      souffle(b, i * 0.6 + 0.35, 0.7, 1800, { type: "lowpass", vers: 150, v: 0.6 });
    }
  },
  // Petite mélodie pentatonique en attendant la vraie musique.
  "lilou-musique": (b) => {
    const m = [587, 659, 784, 880, 784, 659, 587, 440, 494, 587, 659, 587, 494, 440, 392, 440];
    m.forEach((f, i) => note(b, i * 0.3, f, 0.55, { type: "triangle", v: 0.13 }));
  },
};
const DUREE_BOUCLE = 4800;

/** Charge des sons à l'avance, pour qu'ils partent sans retard. */
export function precharger(noms) {
  debloquer();
  if (ctx) for (const url of noms.map(media)) if (url) charger(url).catch(() => {});
}

/** Joue public/medias/<nom> si présent, sinon le bruitage de secours. Renvoie une fonction stop. */
export function jouer(nom, { boucle = false, duree, volume = 1 } = {}) {
  if (typeof window === "undefined") return () => {};
  debloquer();
  if (!ctx) return () => {};
  const bus = ctx.createGain();
  bus.gain.value = volume;
  bus.connect(sortie);
  let arrete = false;
  let minuteur;
  let relance;
  const stop = () => {
    if (arrete) return;
    arrete = true;
    clearTimeout(minuteur);
    clearInterval(relance);
    bus.gain.setTargetAtTime(0, ctx.currentTime, 0.06);
    setTimeout(() => bus.disconnect(), 500);
  };
  const secours = () => {
    synthese[nom]?.(bus);
    if (boucle && synthese[nom]) relance = setInterval(() => synthese[nom](bus), DUREE_BOUCLE);
  };

  const url = media(nom);
  if (url) {
    charger(url)
      .then((tampon) => {
        if (arrete) return;
        const s = ctx.createBufferSource();
        s.buffer = tampon;
        s.loop = boucle;
        s.connect(bus);
        s.start();
        if (duree) minuteur = setTimeout(stop, duree * 1000);
      })
      .catch((e) => {
        console.warn("Son illisible, bruitage de secours", e);
        if (!arrete) secours();
      });
  } else secours();
  return stop;
}
