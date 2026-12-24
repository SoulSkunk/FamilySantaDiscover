"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { jouer } from "../../lib/son";
import s from "./lilou.module.css";
import { POSES, SCENES, Tete } from "./Scenes";

const TOLERANCE = 6; // px autour de Quentin : un doigt est moins précis qu'une souris
const AVANT_INDICE = 12; // erreurs avant qu'un indice s'affiche
const VANNES = ["Raté, ça c'est tata Monique.", "Non. Lui, il est beau.", "Perdu ! Quentin rigole dans ton dos.", "Arrête, il est marié.", "Toujours pas. Tu veux des lunettes ?", "T'as touché un inconnu, là.", "Même pas proche.", "Quentin est vexé que tu l'aies confondu."];

export default function JeuLilou({ gagner }) {
  const [debut, setDebut] = useState(false);
  const [n, setN] = useState(0);
  const [planque, setPlanque] = useState(0);
  const [etat, setEtat] = useState("cherche"); // cherche | trouve | carte
  const [rates, setRates] = useState([]);
  const [vanne, setVanne] = useState(null);
  const vannes = useRef(0);
  const { nom, Dessin, planques } = SCENES[n];
  const p = planques[planque];
  const derniere = n === SCENES.length - 1 && planque === planques.length - 1;

  useEffect(() => jouer("lilou-bienvenue"), []);
  useEffect(() => (debut ? jouer("lilou-musique", { boucle: true, volume: 0.6 }) : undefined), [debut]);
  useEffect(() => {
    if (etat !== "trouve") return;
    const t = setTimeout(() => setEtat("carte"), 900);
    return () => clearTimeout(t);
  }, [etat]);

  function toucher(ev) {
    if (etat !== "cherche") return;
    const q = ev.currentTarget.querySelector("[data-quentin]").getBoundingClientRect();
    if (ev.clientX > q.left - TOLERANCE && ev.clientX < q.right + TOLERANCE && ev.clientY > q.top - TOLERANCE && ev.clientY < q.bottom + TOLERANCE) {
      jouer("kawaii-bon");
      setVanne(null);
      setEtat("trouve");
      return;
    }
    const gag = ev.target.closest("[data-gag]")?.dataset.gag;
    jouer(gag ? "kawaii-miaou-2" : "kawaii-clic");
    setVanne(gag ?? VANNES[vannes.current++ % VANNES.length]);
    const r = ev.currentTarget.getBoundingClientRect();
    setRates((l) => [...l, { id: ev.timeStamp, x: ev.clientX - r.left, y: ev.clientY - r.top }]);
  }

  function continuer() {
    if (derniere) return gagner();
    jouer("kawaii-miaou");
    setRates([]);
    setEtat("cherche");
    if (planque < planques.length - 1) setPlanque(planque + 1);
    else { setPlanque(0); setN(n + 1); }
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
        <svg viewBox="-45 -58 90 100" aria-hidden><Tete r={32} /></svg>
        <div><h2>Trouve le Quentin caché</h2><p>{nom} · {n * 2 + planque + 1} / {SCENES.length * 2}{planque > 0 && " · il a changé de planque !"}</p></div>
      </header>
      <AnimatePresence mode="wait">
        <motion.div key={n} className={s.tableau} onClick={toucher} initial={{ opacity: 0, rotateY: 60 }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: 0, rotateY: -60 }}>
          <svg viewBox="0 0 1000 1000"><Dessin planque={planque} etat={etat} /></svg>
          {rates.slice(-5).map((r) => <span key={r.id} className={s.rate} style={{ left: r.x, top: r.y }}>不是</span>)}
        </motion.div>
      </AnimatePresence>
      <p className={s.aide}>{vanne ?? "Touche pile poil Quentin"}{rates.length >= AVANT_INDICE && <small>Indice{"\u00a0"}: {p.indice}…</small>}</p>
      <AnimatePresence>
        {etat === "carte" && (
          <motion.div className={s.voile} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className={s.prise} initial={{ scale: 0.2, rotate: -25 }} animate={{ scale: 1, rotate: -2 }} transition={{ type: "spring", bounce: 0.5 }}>
              <svg viewBox="-135 -105 270 205">{POSES[p.pose]}</svg>
              <h3>{p.titre}</h3>
              <p>{p.texte}</p>
              <button className={s.bouton} onClick={continuer}>{derniere ? "J'en peux plus de lui" : planque === 0 ? "Il s'enfuit, rattrape-le !" : "Scène suivante"}</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
