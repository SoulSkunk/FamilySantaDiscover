import { Anton, Barlow, Permanent_Marker } from "next/font/google";
import BoutonVocal from "../../components/BoutonVocal";
import Decor from "../../components/Decor";
import Experience from "../../components/Experience";
import Jeu from "./Jeu";
import styles from "./theo.module.css";

const titre = Anton({ weight: "400", subsets: ["latin"], variable: "--titre" });
const tag = Permanent_Marker({ weight: "400", subsets: ["latin"], variable: "--tag" });
const texte = Barlow({ weight: ["500", "700"], subsets: ["latin"], variable: "--texte" });

const Palmier = ({ x, h, r = 1 }) => (
  <g transform={`translate(${x} 600) scale(${r} 1)`} fill="#180a2b">
    <path d={`M-9 0 Q8 ${-h / 2} -4 ${-h} h12 Q24 ${-h / 2} 13 0z`} />
    {[-155, -120, -80, -40, -10, 20].map((a) => <path key={a} transform={`translate(2 ${-h}) rotate(${a})`} d="M0 0 Q70 -34 132 16 Q66 0 0 9z" />)}
    <path transform={`translate(2 ${-h}) scale(-1 1) rotate(20)`} d="M0 0 Q70 -34 132 16 Q66 0 0 9z" />
  </g>
);
const Ville = () => (
  <svg className={styles.ville} viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" aria-hidden>
    <circle cx="600" cy="390" r="185" fill="#ffd267" />
    <path d="M0 600V430h70v-60h60v90h50V330h74v130h60v-70h84v90h74v-50h92v40h76v-80h66v70h84V350h64v110h70v-60h90v80h60V390h66v70h60v140z" fill="#3b1552" />
    <Palmier x={110} h={400} /><Palmier x={235} h={290} r={-1} /><Palmier x={1080} h={420} r={-1} /><Palmier x={960} h={270} />
  </svg>
);
const Drone = () => (
  <svg className={styles.drone} viewBox="0 0 160 70" aria-hidden>
    <g fill="#180a2b"><rect x="52" y="26" width="56" height="22" rx="10" /><path d="M20 22h120v6H20z" /><circle cx="80" cy="52" r="9" /><rect x="22" y="12" width="6" height="16" /><rect x="132" y="12" width="6" height="16" /></g>
    <g fill="#fff" opacity=".7" className={styles.helices}><ellipse cx="25" cy="11" rx="25" ry="3.5" /><ellipse cx="135" cy="11" rx="25" ry="3.5" /></g><circle cx="80" cy="52" r="4" fill="#ff3d6e" />
  </svg>
);

const intro = {
  titre: <>Quiz hilarant<small>Es-tu un vrai mec ?</small></>,
  texte: <><p>10 questions, zéro pitié. Théo, 22 ans, connu des services de Claude.</p><BoutonVocal nom="theo-vocal" className={styles.vocal}>▶ Message vocal reçu</BoutonVocal></>,
  bouton: "Lancer la mission",
  son: "tir",
};
const etapes = [
  {
    contenu: (<><h2>Ça, c'est un vrai homme !</h2><p>Bravo soldat, tu peux être fier de toi.</p><p>Déjà, tu peux ouvrir ta récompense de la question 7, petit chanceux. (Dommage, j'aurais aimé le garder pour moi.)</p></>),
    bouton: "🎁 C'est ouvert !",
  },
  { contenu: (<><h2>Dernière livraison</h2><p>Ensuite, tu vas pouvoir voyager en gardant tes habitudes avec ce dernier cadeau. Tu peux l'ouvrir.</p></>) },
];

export default function PageTheo() {
  return (
    <Experience
      cle="theo" styles={styles} className={`${titre.variable} ${tag.variable} ${texte.variable}`}
      intro={intro} Jeu={Jeu} etapes={etapes}
      victoire={{ texte: <>Mission réussie<small>Respect +</small></>, fete: { couleurs: ["#7bd66b", "#ffd267", "#ff3d6e"], emojis: ["💸", "💵", "💋"] } }}
      decor={<><Ville /><Drone /><Decor elements={["💵", "💸", "🍾", "🌿", "💋", "💰"]} nombre={13} taille={38} /></>}
    />
  );
}
