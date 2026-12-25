"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { jouer, precharger } from "../../lib/son";
import s from "./lilou.module.css";
import { SCENES, TETE } from "./Scenes";

const TOLERANCE = 7; // px autour de Quentin : un doigt est moins précis qu'une souris
const PAUSE = 1000; // ms d'attente après une erreur, pour ne pas tapoter partout au hasard
const AVANT_INDICE = 12; // erreurs avant l'indice écrit
const AVANT_LOUPE = 24; // erreurs avant qu'un cercle montre le coin où chercher
const VANNES = ["Raté, ça c'est tata Monique.", "Non. Lui, il est beau.", "Perdu ! Quentin rigole dans ton dos.", "Arrête, il est marié.", "Toujours pas. Tu veux des lunettes ?", "T'as touché un inconnu, là.", "Même pas proche.", "Quentin est vexé que tu l'aies confondu."];
const pc = (v) => `${v * 100}%`;

export default function JeuLilou({ gagner }) {
  const [debut, setDebut] = useState(false);
  const [n, setN] = useState(0);
  const [etat, setEtat] = useState("cherche"); // cherche | trouve | carte
  const [rates, setRates] = useState([]);
  const [vanne, setVanne] = useState(null);
  const vannes = useRef(0);
  const libre = useRef(0);
  const scene = SCENES[n];
  const [x0, y0, x1, y1] = scene.quentin;
  const derniere = n === SCENES.length - 1;

  useEffect(() => jouer("lilou-bienvenue"), []);
  useEffect(() => (debut ? jouer(scene.musique, { boucle: true, volume: 0.55 }) : undefined), [debut, scene.musique]);
  useEffect(() => {
    // Le décor et la musique d'après se chargent pendant qu'elle cherche.
    const apres = SCENES[debut ? n + 1 : 0];
    if (!apres) return;
    for (const src of [apres.image, apres.portrait]) new Image().src = src;
    precharger([apres.musique]);
  }, [debut, n]);
  useEffect(() => {
    if (etat !== "trouve") return;
    const t = setTimeout(() => setEtat("carte"), 1100);
    return () => clearTimeout(t);
  }, [etat]);

  function toucher(ev) {
    if (etat !== "cherche" || ev.timeStamp < libre.current) return;
    const r = ev.currentTarget.getBoundingClientRect();
    const x = ev.clientX - r.left;
    const y = ev.clientY - r.top;
    const dans = ([a, b, c, d]) => x > a * r.width - TOLERANCE && x < c * r.width + TOLERANCE && y > b * r.height - TOLERANCE && y < d * r.height + TOLERANCE;
    if (dans(scene.quentin)) {
      jouer("kawaii-bon");
      setVanne(null);
      setEtat("trouve");
      return;
    }
    libre.current = ev.timeStamp + PAUSE;
    const sosie = scene.sosies.some(dans);
    jouer(sosie ? "kawaii-miaou-2" : "kawaii-clic");
    setVanne(sosie ? scene.sosie : VANNES[vannes.current++ % VANNES.length]);
    setRates((l) => [...l, { id: ev.timeStamp, x, y }]);
  }

  function continuer() {
    if (derniere) return gagner();
    jouer("kawaii-miaou");
    setRates([]);
    setEtat("cherche");
    setN(n + 1);
  }

  if (!debut) {
    return (
      <div className={s.bienvenue}>
        <motion.p initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring" }}>Bienvenue chérie,<br />t'es prête{"\u00a0"}?<br /><b>Le cauchemar commence.</b></motion.p>
        <button className={s.bouton} onClick={() => { jouer("kawaii-miaou"); setDebut(true); }}>Je suis prête</button>
      </div>
    );
  }
  return (
    <div className={s.jeu}>
      <header>
        <span className={s.tete} data-photo={!!TETE}><img src={TETE ?? SCENES[5].portrait} alt="La tête de Quentin" /></span>
        <div><h2>Trouve le Quentin caché</h2><p>{scene.nom} · {n + 1} / {SCENES.length}</p></div>
      </header>
      <AnimatePresence mode="wait">
        <motion.div key={n} className={s.tableau} onClick={toucher} initial={{ opacity: 0, rotateY: 60 }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: 0, rotateY: -60 }}>
          <img src={scene.image} alt={scene.nom} draggable={false} />
          {rates.length >= AVANT_LOUPE && etat === "cherche" && <i className={s.loupe} style={{ left: pc((x0 + x1) / 2 + (n % 2 ? 0.05 : -0.05)), top: pc((y0 + y1) / 2 + 0.04) }} />}
          {etat !== "cherche" && <i className={s.trouve} style={{ left: pc((x0 + x1) / 2), top: pc((y0 + y1) / 2) }} />}
          {rates.slice(-5).map((r) => <span key={r.id} className={s.rate} style={{ left: r.x, top: r.y }}>不是</span>)}
        </motion.div>
      </AnimatePresence>
      <p className={s.aide}>{vanne ?? "Cherche sa crête rouge. Attention aux sosies !"}{rates.length >= AVANT_INDICE && <small>Indice{"\u00a0"}: {scene.indice}…</small>}</p>
      <AnimatePresence>
        {etat === "carte" && (
          <motion.div className={s.voile} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className={s.prise} initial={{ scale: 0.2, rotate: -25 }} animate={{ scale: 1, rotate: -2 }} transition={{ type: "spring", bounce: 0.5 }}>
              <img src={scene.portrait} alt="" />
              <h3>{scene.titre}</h3>
              <p>{scene.texte}</p>
              <button className={s.bouton} onClick={continuer}>{derniere ? "J'en peux plus de lui" : "Il s'enfuit, rattrape-le !"}</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
