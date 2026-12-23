"use client";
import Link from "next/link";
import { useState } from "react";
import { personnes } from "../data/cadeaux";
import styles from "./accueil.module.css";

export default function Accueil() {
  const [choix, setChoix] = useState(null);

  return (
    <main className={styles.page}>
      <h1>Joyeux Noël</h1>

      {choix ? (
        <>
          <p>Tu es sûr de vouloir accéder à l'espace de {personnes[choix].prenom} ?</p>
          <Link className={styles.bouton} href={`/${choix}`}>Oui</Link>
          <button className={styles.bouton} onClick={() => setChoix(null)}>Non</button>
        </>
      ) : (
        Object.entries(personnes).map(([cle, p]) => (
          <button key={cle} className={styles.bouton} onClick={() => setChoix(cle)}>
            {p.prenom}
          </button>
        ))
      )}
    </main>
  );
}
