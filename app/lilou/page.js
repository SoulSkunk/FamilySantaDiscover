import { Kaushan_Script, Ma_Shan_Zheng, Nanum_Brush_Script, Quicksand } from "next/font/google";
import Decor from "../../components/Decor";
import Experience from "../../components/Experience";
import Jeu from "./Jeu";
import styles from "./lilou.module.css";

const titre = Kaushan_Script({ weight: "400", subsets: ["latin"], variable: "--titre" });
const chinois = Ma_Shan_Zheng({ weight: "400", preload: false, variable: "--chinois" });
const coreen = Nanum_Brush_Script({ weight: "400", preload: false, variable: "--coreen" });
const texte = Quicksand({ weight: ["600", "700"], subsets: ["latin"], variable: "--texte" });

const Minou = () => (
  <svg className={styles.minou} viewBox="0 0 240 200" aria-hidden>
    <path d="M42 84 L34 18 L92 44 M198 84 L206 18 L148 44" fill="#fff" stroke="#3b2230" strokeWidth="7" strokeLinejoin="round" />
    <ellipse cx="120" cy="112" rx="98" ry="76" fill="#fff" stroke="#3b2230" strokeWidth="7" /><path d="M46 78 L42 28 L88 50z M194 78 L198 28 L152 50z" fill="#fff" />
    <ellipse cx="78" cy="118" rx="8" ry="12" fill="#3b2230" /><ellipse cx="162" cy="118" rx="8" ry="12" fill="#3b2230" /><ellipse cx="120" cy="134" rx="10" ry="7" fill="#ffc83d" />
    <path d="M36 112L4 104M36 130L4 132M204 112L236 104M204 130L236 132" stroke="#3b2230" strokeWidth="6" strokeLinecap="round" />
    <g transform="translate(176 46) rotate(18)" fill="#ff5c95" stroke="#3b2230" strokeWidth="6" strokeLinejoin="round"><path d="M0 0 L-44 -24 Q-54 0 -44 24z" /><path d="M0 0 L44 -24 Q54 0 44 24z" /><circle r="13" /></g>
  </svg>
);
const Cerisier = () => (
  <svg className={styles.cerisier} viewBox="0 0 600 220" role="img" aria-label="Branche de cerisier en fleur">
    <path d="M0 190 Q130 170 230 120 T590 40 M230 120 Q280 170 390 176 M140 158 Q170 90 250 44 M400 76 Q440 120 520 124" fill="none" stroke="#6b4038" strokeWidth="9" strokeLinecap="round" />
    {[[60, 176], [120, 130], [168, 96], [206, 66], [252, 42], [236, 118], [292, 146], [340, 172], [392, 174], [310, 96], [366, 66], [420, 88], [470, 112], [522, 124], [450, 48], [510, 60], [580, 40], [90, 190]].map(([x, y], i) => (
      <g key={x + y} transform={`translate(${x} ${y}) rotate(${i * 31}) scale(${0.8 + (i % 4) * 0.16})`}>
        {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy="-13" rx="9" ry="13" fill={i % 3 ? "#ffb3cd" : "#ffd6e4"} />)}<circle r="6" fill="#e0527f" />
      </g>
    ))}
  </svg>
);

const intro = {
  visuel: <Minou />,
  titre: <>Lilou <span className={styles.hanzi}>圣诞快乐</span></>,
  texte: <p>À ton tour mon bébé, j'espère que ça va te faire rigoler. Tu es prête ? C'est parti !</p>,
  bouton: "🎀 Entrer",
  son: "kawaii-miaou",
};
const etapes = [
  { contenu: (<><h2>Ma belle chérie,</h2><p>Pour ce Noël tu as plusieurs cadeaux. Pour commencer, tu peux ouvrir ton premier cadeau.</p><Cerisier /></>), bouton: "🌸 C'est ouvert !" },
  { contenu: (<><h2>C'est ouvert ?</h2><p>Bien, tu peux passer au second, <span className={styles.hanzi} title="coquine">小调皮</span></p></>), bouton: "🎀 Et le dernier ?" },
  { contenu: (<><h2>Et pour finir…</h2><p>J'espère réaliser un de tes rêves. Je suis Luffy ce soir, tu es <span className={styles.hangeul}>휘민</span>.</p><p><strong>Ouvre le dernier !</strong></p></>) },
];

export default function PageLilou() {
  return (
    <Experience
      cle="lilou" sons={{ suite: "kawaii-bon" }} styles={styles} className={[titre, chinois, coreen, texte].map((f) => f.variable).join(" ")}
      intro={intro} Jeu={Jeu} etapes={etapes}
      victoire={{ texte: <span className={styles.hanzi}>恭喜</span>, son: "feu-artifice", fete: { feu: true, salves: 8, couleurs: ["#e8203f", "#ffc83d", "#ff8fbd", "#fff"] } }}
      decor={<Decor elements={["🌸", "♪", "猫", "🎀", "♫", "爱", "🐈", "福"]} nombre={18} taille={40} sens="monte" />}
    />
  );
}
