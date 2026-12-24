import { Alex_Brush, Cormorant_Garamond } from "next/font/google";
import Chihuahua from "../../components/Chihuahua";
import Decor from "../../components/Decor";
import Experience from "../../components/Experience";
import styles from "./corinne.module.css";
import Jeu from "./Jeu";

const titre = Alex_Brush({ weight: "400", subsets: ["latin"], variable: "--titre" });
const texte = Cormorant_Garamond({ weight: ["500", "700"], subsets: ["latin"], variable: "--texte" });

const intro = {
  visuel: <div className={styles.portrait}><Chihuahua poil="#a8693a" clair="#ecd0a8" ombre="#85502a" /></div>,
  titre: "Pour toi, Maman",
  texte: <p>52 ans sur le papier, beaucoup moins dans la tête.<br />Avant d'ouvrir ton cadeau, il y a un petit souci avec les chiens…</p>,
  bouton: "🐾 Voir les dégâts",
  son: "chihuahua-2",
};
const etapes = [{
  contenu: (
    <>
      <h2>Maman,</h2>
      <p>Tu as reçu cette année un des cadeaux les plus utiles que tu n'aies jamais reçus, je sais que tu aimes ça ;)</p>
      <p>C'est de la part de Papi, India et moi, on t'aime très fort.</p>
      <p>J'espère que Jager ne sera pas trop méchant avec :)</p>
      <p><strong>C'est parti, ouvre ton cadeau !</strong></p>
    </>
  ),
}];

export default function PageCorinne() {
  return (
    <Experience
      cle="corinne" styles={styles} className={`${titre.variable} ${texte.variable}`}
      intro={intro} Jeu={Jeu} etapes={etapes}
      victoire={{ texte: "Victoire !", son: "chihuahua-3", fete: { couleurs: ["#c49a6c", "#f3e3cb", "#b3262e", "#e8b84a"], emojis: ["🐾", "🦴"] } }}
      decor={<><div className={styles.vent} aria-hidden><i /><i /><i /><i /></div><Decor elements={["🐾", "🦴", "🐾", "💩"]} nombre={13} /></>}
    />
  );
}
