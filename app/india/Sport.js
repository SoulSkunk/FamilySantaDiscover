// India en plein effort. Les mains restent fixées (barre ou sol) et les coudes se plient tout seuls.
import { motion, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";
import { Visage } from "./Personnages";

const PEAU = "#fbd3b6";
const PULL = "#c8323f";
const JEAN = "#3b5a8c";

/** Coude d'un bras épaule -> main, avec deux segments de longueur `l`. `cote` : 1 ou -1. */
function coude(ex, ey, mx, my, l, cote) {
  const dx = mx - ex;
  const dy = my - ey;
  const d = Math.max(1, Math.hypot(dx, dy));
  const h = Math.sqrt(Math.max(0, l * l - (d / 2) ** 2)) * cote;
  return [ex + dx / 2 - (dy / d) * h, ey + dy / 2 + (dx / d) * h];
}
const bras = (ex, ey, mx, my, l, cote) => {
  const [cx, cy] = coude(ex, ey, mx, my, l, cote);
  return `M${ex} ${ey} L${cx} ${cy} L${mx} ${my}`;
};

function useEffort(haut) {
  const p = useSpring(0, { stiffness: 190, damping: 22 });
  useEffect(() => { p.set(haut ? 1 : 0); }, [haut, p]);
  return p;
}

export function Traction({ rondeur, haut, humeur }) {
  const p = useEffort(haut);
  const g = rondeur / 10;
  const BARRE = 60;
  const monte = useTransform(p, (v) => 116 - v * 116); // corps suspendu -> menton à la barre
  const ex = 34 + g * 26; // demi-largeur d'épaules
  const mx = 92 + g * 14;
  const L = 92;
  const gauche = useTransform(monte, (y) => bras(200 - ex, 168 + y, 200 - mx, BARRE, L, -1));
  const droite = useTransform(monte, (y) => bras(200 + ex, 168 + y, 200 + mx, BARRE, L, 1));
  const jambes = useTransform(p, [0, 1], [0, -16]);
  const ep = 24 + g * 13;
  return (
    <svg viewBox="0 0 400 560">
      <path d="M40 556 V40 M360 556 V40" stroke="#7d8694" strokeWidth="16" strokeLinecap="round" />
      <path d="M22 556 h40 M338 556 h40" stroke="#5d6573" strokeWidth="12" strokeLinecap="round" />
      <path d={`M30 ${BARRE} H370`} stroke="#c5ccd6" strokeWidth="13" strokeLinecap="round" />
      <motion.g style={{ y: monte }}>
        <motion.g style={{ rotate: jambes, transformOrigin: "200px 300px" }}>
          <path d="M184 288 L178 362 L190 418 M216 288 L222 362 L210 418" stroke={JEAN} strokeWidth={27 + g * 14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M182 432 h20 M200 436 h20" stroke="#fff" strokeWidth="19" strokeLinecap="round" />
        </motion.g>
        <path d={`M${200 - ex} 156 Q200 142 ${200 + ex} 156 Q${206 + ex + g * 66} 240 ${222 + g * 50} 306 H${178 - g * 50} Q${194 - ex - g * 66} 240 ${200 - ex} 156Z`} fill={PULL} />
        <text x="200" y="246" textAnchor="middle" fontSize="36">🍩</text>
      </motion.g>
      <motion.path d={gauche} stroke={PULL} strokeWidth={ep} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <motion.path d={droite} stroke={PULL} strokeWidth={ep} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <motion.g style={{ y: monte }}><g transform="translate(66 -6) scale(.67)"><Visage rondeur={rondeur} humeur={humeur} /></g></motion.g>
      {[-1, 1].map((c) => <rect key={c} x={200 + c * mx - 15} y={BARRE - 15} width="30" height="29" rx="12" fill={PEAU} />)}
    </svg>
  );
}

const PIED = [80, 268];
const MAIN = [392, 282];
const LONG = 300; // pieds -> épaules

export function Pompe({ rondeur, haut, humeur }) {
  const p = useEffort(haut);
  const g = rondeur / 10;
  // Corps gainé : tout est placé le long de l'axe pieds -> épaules, qui pivote autour des pieds.
  const angle = useTransform(p, (v) => ((8 + g * 7) * (1 - v) + (22 + g * 2) * v) * (-Math.PI / 180));
  const pt = (a, u, v = 0) => [PIED[0] + Math.cos(a) * u - Math.sin(a) * v, PIED[1] + Math.sin(a) * u + Math.cos(a) * v];
  const P = (a, u, v) => pt(a, u, v).map((n) => n.toFixed(1)).join(" ");
  const jambes = useTransform(angle, (a) => `M${P(a, 6)} L${P(a, 168)}`);
  const chaussure = useTransform(angle, (a) => `M${P(a, 0, -8)} L${P(a, -2, 10)}`);
  const ventre = 24 + g * 34;
  const torse = useTransform(angle, (a) => `M${P(a, 150, -17 - g * 6)} Q${P(a, 230, -26 - g * 12)} ${P(a, LONG, -20)} Q${P(a, LONG + 22, 0)} ${P(a, LONG, 20)} Q${P(a, 220, ventre)} ${P(a, 150, 17 + g * 8)} Z`);
  const cou = useTransform(angle, (a) => `M${P(a, LONG)} L${P(a, LONG + 34, -16)}`);
  const arriere = useTransform(angle, (a) => bras(...pt(a, LONG - 4), MAIN[0] - 14, MAIN[1] - 6, 66, 1));
  const avant = useTransform(angle, (a) => bras(...pt(a, LONG - 8, 4), ...MAIN, 66, 1));
  const tx = useTransform(angle, (a) => pt(a, LONG + 44, -26)[0] - 104);
  const ty = useTransform(angle, (a) => pt(a, LONG + 44, -26)[1] - 70);
  const ep = 22 + g * 8;
  return (
    <svg viewBox="0 0 560 320">
      <rect x="24" y="284" width="512" height="17" rx="8" fill="#58c4b8" />
      <motion.path d={arriere} stroke="#9e2330" strokeWidth={ep} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <motion.path d={jambes} stroke={JEAN} strokeWidth={28 + g * 13} strokeLinecap="round" />
      <motion.path d={chaussure} stroke="#fff" strokeWidth="21" strokeLinecap="round" />
      <motion.path d={cou} stroke="#f3c3a2" strokeWidth="20" strokeLinecap="round" />
      <motion.path d={torse} fill={PULL} />
      <motion.g style={{ x: tx, y: ty }}><g transform="scale(.52)"><Visage rondeur={rondeur} humeur={humeur} /></g></motion.g>
      <motion.path d={avant} stroke={PULL} strokeWidth={ep} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <motion.path d={avant} stroke="#a82833" strokeWidth="2.5" fill="none" opacity=".5" />
      <path d={`M${MAIN[0]} ${MAIN[1] - 4} h20`} stroke={PEAU} strokeWidth="17" strokeLinecap="round" />
    </svg>
  );
}
