"use client";
// Déroulé commun aux 5 pages : intro -> mini-jeu -> victoire -> message.
// `styles` (le module CSS de la personne) doit fournir : page, titre, texte, bouton, carte, victoire.
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { fete } from "../lib/fete";
import { debloquer, jouer } from "../lib/son";
import c from "./Experience.module.css";

const DUREE_VICTOIRE = 3600;

export default function Experience({ cle, styles, intro, Jeu, victoire, etapes, decor, sons, className = "" }) {
  const [phase, setPhase] = useState("intro");
  const [dejaGagne, setDejaGagne] = useState(false);
  const [etape, setEtape] = useState(0);

  useEffect(() => {
    // Si l'iPad recharge la page, pas besoin de refaire le jeu pour relire le message.
    try { setDejaGagne(localStorage.getItem(`gagne-${cle}`) === "1"); } catch {}
  }, [cle]);

  const gagner = useCallback(() => {
    try { localStorage.setItem(`gagne-${cle}`, "1"); } catch {}
    setEtape(0);
    setPhase("victoire");
  }, [cle]);

  useEffect(() => {
    if (phase !== "victoire") return;
    const stopSon = jouer(victoire.son ?? "victoire");
    const stopFete = fete(victoire.fete);
    const t = setTimeout(() => setPhase("message"), DUREE_VICTOIRE);
    return () => { clearTimeout(t); stopFete(); stopSon(); };
  }, [phase, victoire]);

  const entree = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.35 } };
  const e = etapes[etape];

  return (
    <MotionConfig reducedMotion="user">
      <main className={`${c.scene} ${styles.page} ${className}`} data-phase={phase} onContextMenu={(ev) => ev.preventDefault()}>
        {phase !== "jeu" && decor}
        <AnimatePresence mode="wait">
          {phase === "intro" && (
            <motion.section key="intro" className={c.phase} {...entree}>
              <Link href="/" className={c.accueil} aria-label="Accueil">🏠</Link>
              {intro.visuel}
              <motion.h1 className={styles.titre} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15, type: "spring" }}>
                {intro.titre}
              </motion.h1>
              <div className={styles.texte}>{intro.texte}</div>
              <motion.button className={styles.bouton} whileTap={{ scale: 0.93 }} onClick={() => { debloquer(); jouer(intro.son ?? "pop"); setPhase("jeu"); }}>
                {intro.bouton}
              </motion.button>
              {dejaGagne && (
                <button className={c.rejouer} onClick={() => { debloquer(); setEtape(0); setPhase("message"); }}>Relire mon message</button>
              )}
            </motion.section>
          )}
          {phase === "jeu" && (
            <motion.section key="jeu" className={c.jeu} {...entree}>
              <Jeu gagner={gagner} />
            </motion.section>
          )}
          {phase === "victoire" && (
            <motion.section key="victoire" className={c.phase} {...entree}>
              <motion.div className={styles.victoire} initial={{ scale: 0.3, rotate: -8 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", bounce: 0.55 }}>
                {victoire.texte}
              </motion.div>
            </motion.section>
          )}
          {phase === "message" && (
            <motion.section key={`message-${etape}`} className={c.phase} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} transition={{ duration: 0.45 }}>
              <div className={styles.carte}>{e.contenu}</div>
              {etapes.length > 1 && (
                <div className={c.points} aria-hidden>{etapes.map((_, i) => <i key={i} data-on={i <= etape} />)}</div>
              )}
              {etape < etapes.length - 1 ? (
                <motion.button className={styles.bouton} whileTap={{ scale: 0.93 }} onClick={() => { jouer(sons?.suite ?? "bon"); setEtape(etape + 1); }}>{e.bouton}</motion.button>
              ) : (
                <button className={c.rejouer} onClick={() => setPhase("intro")}>Rejouer</button>
              )}
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}
