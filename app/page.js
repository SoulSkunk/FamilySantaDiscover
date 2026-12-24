"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Mountains_of_Christmas } from "next/font/google";
import Decor from "../components/Decor";
import { personnes } from "../data/cadeaux";
import styles from "./accueil.module.css";

const police = Mountains_of_Christmas({ weight: "700", subsets: ["latin"], variable: "--titre" });
const looks = {
  corinne: ["🐾", "#c49a6c"],
  lilou: ["🌸", "#f58fb4"],
  quentin: ["🐔", "#2f8dff"],
  theo: ["💸", "#7b3fb5"],
  india: ["🍫", "#8a4b2a"],
};

export default function Accueil() {
  const [choix, setChoix] = useState(null);

  return (
    <main className={`${styles.page} ${police.variable}`}>
      <Decor elements={["❄", "❅", "❆"]} nombre={22} />
      <h1>Joyeux Noël</h1>
      <p>À qui le tour ?</p>
      <div className={styles.paquets}>
        {Object.entries(personnes).map(([cle, p], i) => (
          <motion.button
            key={cle} className={styles.paquet} style={{ "--c": looks[cle][1] }}
            initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.08, type: "spring" }}
            whileTap={{ scale: 0.94, rotate: -2 }} onClick={() => setChoix(cle)}
          >
            <span>{looks[cle][0]}</span>{p.prenom}
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {choix && (
          <motion.div className={styles.voile} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className={styles.boite} role="dialog" aria-modal="true" initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
              <p>Tu es sûr de vouloir accéder à l'espace de {personnes[choix].prenom} ?</p>
              <div>
                <Link className={styles.bouton} href={`/${choix}`}>Oui</Link>
                <button className={styles.bouton} onClick={() => setChoix(null)}>Non</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
