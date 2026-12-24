"use client";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { jouer } from "../../lib/son";
import { CARTES } from "./cartes";
import s from "./quentin.module.css";

const DUREE_EXTRAIT = 7; // les morceaux de musique sont déjà coupés à 4 s
const ESSAIS_AVANT_INDICE = 3;

/** Mélange où aucune carte n'est déjà à sa place. */
function melanger() {
  const o = CARTES.map((_, i) => i);
  do {
    for (let i = o.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [o[i], o[j]] = [o[j], o[i]];
    }
  } while (o.some((c, i) => c === i));
  return o;
}

export default function JeuQuentin({ gagner }) {
  const [ordre, setOrdre] = useState(melanger); // ordre[place] = numéro de carte
  const [bons, setBons] = useState([]); // places verrouillées
  const [rouge, setRouge] = useState(false);
  const [essais, setEssais] = useState(0);
  const [indiceA, setIndiceA] = useState(0);
  const [glisse, setGlisse] = useState(null);
  const cases = useRef([]);
  const stopSon = useRef(() => {});
  const fini = bons.length === CARTES.length;

  useEffect(() => () => stopSon.current(), []);
  useEffect(() => {
    if (!fini) return;
    const t = setTimeout(gagner, 1500);
    return () => clearTimeout(t);
  }, [fini, gagner]);

  function lacher(de, ev) {
    setGlisse(null);
    const { clientX: x, clientY: y } = ev.changedTouches?.[0] ?? ev;
    const vers = cases.current.findIndex((c) => {
      const r = c.getBoundingClientRect();
      return x > r.left && x < r.right && y > r.top && y < r.bottom;
    });
    if (vers < 0 || vers === de || bons.includes(vers)) return;
    jouer("pop");
    setRouge(false);
    setOrdre((o) => { const n = [...o]; [n[de], n[vers]] = [n[vers], n[de]]; return n; });
  }

  function valider() {
    const ok = ordre.flatMap((c, i) => (c === i ? [i] : []));
    jouer(ok.length > bons.length ? "bon" : "faux");
    setBons(ok);
    setRouge(true);
    setEssais(essais + 1);
  }

  function indice() {
    const place = ordre.findIndex((c, i) => c !== i);
    const de = ordre.indexOf(place);
    const n = [...ordre];
    [n[place], n[de]] = [n[de], n[place]];
    setOrdre(n);
    setBons(n.flatMap((c, i) => (c === i ? [i] : [])));
    setIndiceA(essais);
    jouer("bon");
  }

  function ecouter(carte) {
    if (!carte.son) return;
    stopSon.current();
    stopSon.current = jouer(carte.son, { duree: DUREE_EXTRAIT });
  }

  return (
    <div className={s.jeu}>
      <header>
        <h2>Reconstitue la soirée</h2>
        <p>Glisse les flashs dans l'ordre, de gauche à droite puis de haut en bas. Touche une carte pour écouter.</p>
      </header>
      <div className={s.grille}>
        {ordre.map((c, place) => {
          const carte = CARTES[c];
          const ok = bons.includes(place);
          return (
            <div key={place} ref={(el) => { if (el) cases.current[place] = el; }} className={s.case} style={{ zIndex: glisse === c ? 5 : 1 }}>
              <motion.div
                key={carte.id} layoutId={carte.id} role="button" tabIndex={0} aria-label={`${carte.nom} ${place + 1}`}
                className={s.flash} data-carte={carte.id} data-photo={!!carte.photo} data-etat={ok ? "vert" : rouge ? "rouge" : ""}
                drag={!ok} dragSnapToOrigin dragElastic={1} dragMomentum={false}
                whileDrag={{ scale: 1.08, rotate: 3 }}
                onDragStart={() => setGlisse(c)} onDragEnd={(ev) => lacher(place, ev)} onTap={() => ecouter(carte)}
              >
                <b>{place + 1}</b>
                {carte.photo ? <img src={carte.photo} alt="" draggable={false} style={{ objectPosition: carte.cadrage }} />
                  : <span data-long={!!carte.img}>{carte.img ?? "🔊"}</span>}
              </motion.div>
            </div>
          );
        })}
        <div className={s.valide}>
          <button className={s.bouton} disabled={fini} onClick={valider}>{fini ? "Cocorico !" : "🐔 Valider"}</button>
          {!fini && essais - indiceA >= ESSAIS_AVANT_INDICE && <button className={s.indice} onClick={indice}>🥚 Un indice</button>}
        </div>
      </div>
      <p className={s.score}>{bons.length} / {CARTES.length} souvenirs retrouvés</p>
    </div>
  );
}
