import { Chicle, Fredoka } from "next/font/google";
import Decor from "../../components/Decor";
import Experience from "../../components/Experience";
import styles from "./india.module.css";
import Jeu from "./Jeu";

const titre = Chicle({ weight: "400", subsets: ["latin"], variable: "--titre" });
const texte = Fredoka({ subsets: ["latin"], variable: "--texte" });

const intro = {
  visuel: <div className={styles.usine} aria-hidden><span>🍭</span><span>🍫</span><span>🍔</span><span>🍫</span><span>🍭</span></div>,
  titre: "La fabrique d'India",
  texte: <p>Tu as trouvé le ticket d'or ! Rivière de chocolat, saucissons géants et bonbons à volonté : entre, tout se mange.</p>,
  bouton: "🎫 Utiliser le ticket d'or",
  son: "croque",
};
const etapes = [{
  contenu: (
    <>
      <h2>Ma jolie belle-sœur,</h2>
      <p>J'espère que tu n'es pas trop triste d'avoir raté Louis ? De toute façon tu as Théo, qui n'a rien à envier à Louis (presque).</p>
      <p>Enfin bref, pour ce Noël tu as plusieurs cadeaux. Je te laisse les ouvrir dans l'ordre que tu souhaites, tu rayonneras encore plus que maintenant.</p>
    </>
  ),
}];

export default function PageIndia() {
  return (
    <Experience
      cle="india" styles={styles} className={`${titre.variable} ${texte.variable}`}
      intro={intro} Jeu={Jeu} etapes={etapes}
      victoire={{ texte: "Victoire !", fete: { couleurs: ["#ffcf4a", "#e8447a", "#7a3b1d", "#58c4b8"], emojis: ["🍬", "🍔", "🍭"] } }}
      decor={<Decor elements={["🍬", "🍔", "🍭", "🍩", "🍫", "🧀"]} nombre={16} taille={42} />}
    />
  );
}
