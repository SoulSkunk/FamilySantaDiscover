"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { jouer } from "../../lib/son";
import s from "./lilou.module.css";
import { SCENES, Tete } from "./Scenes";

export default function JeuLilou({ gagner }) {
  const [debut, setDebut] = useState(false);
  const [n, setN] = useState(0);
  const [trouve, setTrouve] = useState(false);
  const [rates, setRates] = useState([]);
  const dernier = useRef(false);
  const { nom, Dessin } = SCENES[n];

  useEffect(() => jouer("lilou-bienvenue"), []);
  useEffect(() => (debut ? jouer("lilou-musique", { boucle: true, volume: 0.6 }) : undefined), [debut]);
  useEffect(() => {
    if (!trouve) return;
    const t = setTimeout(() => {
      if (n === SCENES.length - 1) return gagner();
      setTrouve(false); setRates([]); setN(n + 1);
    }, 2000);
    return () => clearTimeout(t);
  }, [trouve, n, gagner]);

  function toucher(ev) {
    if (trouve) return;
    // Toute la silhouette compte, même cachée derrière quelqu'un : un doigt est moins précis qu'une souris.
    const q = ev.currentTarget.querySelector("[data-quentin]").getBoundingClientRect();
    if (ev.clientX > q.left && ev.clientX < q.right && ev.clientY > q.top && ev.clientY < q.bottom) {
      jouer("bon");
      setTrouve(true);
      return;
    }
    const r = ev.currentTarget.getBoundingClientRect();
    dernier.current = !dernier.current;
    jouer(dernier.current ? "miaou" : "faux");
    setRates((l) => [...l, { id: ev.timeStamp, x: ev.clientX - r.left, y: ev.clientY - r.top }]);
  }

  if (!debut) {
    return (
      <div className={s.bienvenue}>
        <motion.p initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring" }}>Bienvenue chérie, t'es prête ?<br /><b>Le cauchemar commence.</b></motion.p>
        <button className={s.bouton} onClick={() => setDebut(true)}>Je suis prête</button>
      </div>
    );
  }
  return (
    <div className={s.jeu}>
      <header>
        <svg viewBox="-45 -58 90 100" aria-hidden><Tete r={32} /></svg>
        <div><h2>Trouve le Quentin caché</h2><p>{nom} · {n + 1} / {SCENES.length}</p></div>
      </header>
      <AnimatePresence mode="wait">
        <motion.div key={n} className={s.tableau} onClick={toucher} initial={{ opacity: 0, rotateY: 60 }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: 0, rotateY: -60 }}>
          <svg viewBox="0 0 1000 1000">{<Dessin trouve={trouve} />}</svg>
          {rates.slice(-5).map((r) => <span key={r.id} className={s.rate} style={{ left: r.x, top: r.y }}>不是</span>)}
        </motion.div>
      </AnimatePresence>
      <p className={s.aide}>{trouve ? "找到了 ! Trouvé !" : rates.length >= 8 ? ["Indice : il danse, à droite…", "Indice : regarde derrière un buisson, à gauche…", "Indice : il se prend pour un chat sur l'étagère…"][n] : "Touche pile poil Quentin"}</p>
    </div>
  );
}
