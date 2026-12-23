"use client";
// Logique commune : quel cadeau (?g=id) afficher dans l'espace d'une personne.
// Le design et le mini-jeu de chacun viendront dans app/<prénom>/page.js
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { personnes } from "../data/cadeaux";

function Contenu({ cle, styles }) {
  const personne = personnes[cle];
  const id = useSearchParams().get("g");
  const index = personne.cadeaux.findIndex((c) => c.id === id);
  const cadeau = personne.cadeaux[index];

  return (
    <main className={styles.page}>
      <h1>L'espace de {personne.prenom}</h1>

      {cadeau ? (
        <>
          <p>Cadeau {index + 1} : le mini-jeu arrive bientôt…</p>
          <Link className={styles.bouton} href={`/${cle}`}>Mes autres cadeaux</Link>
        </>
      ) : (
        personne.cadeaux.map((c, i) => (
          <Link key={c.id} className={styles.bouton} href={`/${cle}?g=${c.id}`}>
            Cadeau {i + 1}
          </Link>
        ))
      )}

      <Link className={styles.bouton} href="/">Accueil</Link>
    </main>
  );
}

export default function Espace(props) {
  return (
    <Suspense>
      <Contenu {...props} />
    </Suspense>
  );
}
