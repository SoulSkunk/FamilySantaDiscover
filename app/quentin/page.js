import { Lilita_One, Nunito } from "next/font/google";
import Decor from "../../components/Decor";
import Experience from "../../components/Experience";
import Jeu from "./Jeu";
import styles from "./quentin.module.css";

const titre = Lilita_One({ weight: "400", subsets: ["latin"], variable: "--titre" });
const texte = Nunito({ subsets: ["latin"], variable: "--texte" });

const intro = {
  visuel: <div className={styles.reveil} aria-hidden><span>🐔</span><span>🛏️</span></div>,
  titre: "Quentin, réveille-toi !",
  texte: (
    <>
      <p>Quentin se réveille en panique, attaché dans un lit, sans sa dignité. Il n'a aucun souvenir de sa soirée d'hier, aide-le à s'en rappeler !</p>
      <p>Il n'a que des flashs et des bruits de la soirée. Reconstitue tous ces indices dans l'ordre pour qu'il se rappelle ce qu'il a fait !</p>
    </>
  ),
  bouton: "🥚 Remonter la soirée",
  son: "coq",
};
const etapes = [
  {
    contenu: (<><h2>Mon petit Quentin,</h2><p>Pour ce Noël, de ma part, tu auras deux cadeaux.</p><p>Tu peux ouvrir le premier, je sais que tu es coquet.</p></>),
    bouton: "🎁 C'est ouvert !",
  },
  { contenu: (<><h2>Allez, au second !</h2><p>Je pense que tu vas avoir du mal à l'utiliser dans ta voiture, celui-là.</p></>) },
];

export default function PageQuentin() {
  return (
    <Experience
      cle="quentin" styles={styles} className={`${titre.variable} ${texte.variable}`}
      intro={intro} Jeu={Jeu} etapes={etapes}
      victoire={{ texte: "Cocorico !", son: "coq", fete: { couleurs: ["#ffcf3f", "#fff", "#1f7bff", "#ff5a3c"], emojis: ["🐔", "🥚", "🐣"] } }}
      decor={<>
        <Decor elements={["🥚", "🐔", "🥚", "🐣", "💥"]} nombre={12} sens="traverse" taille={50} />
        <p className={styles.blague} data-n="1" aria-hidden>You should pick Mercy</p>
        <p className={styles.blague} data-n="2" aria-hidden>What does the fox say ?</p>
        <p className={styles.blague} data-n="3" aria-hidden>Ta poule est prête !</p>
      </>}
    />
  );
}
