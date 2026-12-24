// Les trois scènes « Où est Quentin ? ». Repère : 1000 x 1000, dessinées du fond vers l'avant.
import { media } from "../../lib/medias";

const PEAUX = ["#f7d3b5", "#eebf98", "#d9a274", "#fbdcc4"];
const HAUTS = ["#e65a7d", "#4aa3a2", "#f2b23e", "#7d6bc4", "#ffffff", "#5b8fd6", "#e98a4b", "#4b5a78"];
const CHEVEUX = ["#2b2024", "#4a2f24", "#17141a", "#7a4a2a", "#d86f9b"];

function Personne({ x, y, k, i, chapeau }) {
  const peau = PEAUX[i % 4];
  const ch = CHEVEUX[(i * 3) % 5];
  const haut = HAUTS[(i * 5 + 1) % 8];
  const accessoire = i % 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${i % 2 ? -k : k} ${k})`}>
      <path d="M-13 52v34M13 52v34" stroke={i % 3 ? "#3a3550" : "#8a6f5a"} strokeWidth="15" strokeLinecap="round" />
      <path d="M-28 60 Q-32 0 0 -4 Q32 0 28 60z" fill={haut} />
      {accessoire === 1 && <path d="M-27 28h54M-28 44h56" stroke="#fff" strokeWidth="5" opacity=".7" />}
      <path d={i % 3 === 0 ? "M24 14 L48 -18" : "M24 14 L36 44"} stroke={haut} strokeWidth="12" strokeLinecap="round" /><path d="M-24 14 L-36 44" stroke={haut} strokeWidth="12" strokeLinecap="round" />
      {i % 3 === 0 && <><path d="M48 -18v-14" stroke="#6b4a33" strokeWidth="4" /><circle cx="48" cy="-40" r="11" fill="#e8434f" /><circle cx="48" cy="-54" r="8" fill="#e8434f" /></>}
      <circle cy="-30" r="25" fill={peau} />
      {i % 2 ? <path d="M-27 -26 Q-30 -60 0 -60 Q30 -60 27 -26 Q18 -44 -6 -44 Q-20 -42 -27 -26z" fill={ch} /> : <path d="M-28 4 Q-34 -62 0 -62 Q34 -62 28 4 L20 -2 Q24 -34 8 -44 Q-14 -40 -20 -2z" fill={ch} />}
      <circle cx="-8" cy="-28" r="3" fill="#2a1c1c" /><circle cx="9" cy="-28" r="3" fill="#2a1c1c" /><path d="M-6 -17q6 6 12 0" stroke="#a8434a" strokeWidth="2.5" fill="none" />
      {chapeau && accessoire === 2 && <path d="M-46 -48 L0 -84 L46 -48 Q0 -38 -46 -48z" fill="#dfb866" stroke="#b98d3e" strokeWidth="3" />}
      {accessoire === 4 && <g><path d="M-22 -50l-4 -26 20 13zM22 -50l4 -26 -20 13z" fill="#fff" stroke="#e65a7d" strokeWidth="3" /></g>}
    </g>
  );
}

const Chat = ({ x, y, k = 1, c = "#fff" }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d="M26 34 q30 -4 20 -34" stroke={c} strokeWidth="9" fill="none" strokeLinecap="round" /><ellipse cy="26" rx="29" ry="25" fill={c} />
    <path d="M-27 -14l-3 -26 20 11zM27 -14l3 -26 -20 11z" fill={c} /><ellipse cy="-9" rx="30" ry="24" fill={c} />
    <circle cx="-11" cy="-9" r="3.5" fill="#33262b" /><circle cx="11" cy="-9" r="3.5" fill="#33262b" /><ellipse cy="-1" rx="4" ry="3" fill="#f0a63a" /><path d="M-20 -3l-18 -3M-20 2l-18 3M20 -3l18 -3M20 2l18 3" stroke="#33262b" strokeWidth="1.6" />
  </g>
);

/** Tête de Quentin : la vraie dès que public/medias/quentin-tete.* existe, sinon ce dessin. */
export function Tete({ r = 32 }) {
  const photo = media("quentin-tete");
  if (photo) return <image href={photo} x={-r * 1.3} y={-r * 1.3} width={r * 2.6} height={r * 2.6} preserveAspectRatio="xMidYMid meet" />;
  return (
    <g transform={`scale(${r / 32})`}>
      <circle r="31" fill="#f3c7a4" /><path d="M-32 -2 Q-36 -40 0 -40 Q36 -40 32 -2 Q24 -22 0 -20 Q-22 -22 -32 -2z" fill="#6b4327" />
      <circle cx="-11" cy="-2" r="7" fill="#fff" /><circle cx="11" cy="-2" r="7" fill="#fff" /><circle cx="-9" cy="-1" r="3.5" fill="#222" /><circle cx="9" cy="-1" r="3.5" fill="#222" />
      <path d="M-13 13q13 15 26 0z" fill="#a8323f" /><path d="M-8 -38 q-4 -17 6 -13 q3 -11 9 0 q9 -3 4 13z" fill="#e8434f" />
    </g>
  );
}

const POSES = {
  quatrePattes: (
    <><path d="M-52 34v38M-22 34v38M34 32v40M56 30v42" stroke="#3568b8" strokeWidth="16" strokeLinecap="round" /><path d="M-64 6 Q-72 -26 -38 -24 L44 -4 Q66 8 58 38 H-52 Q-66 32 -64 6z" fill="#3b8cff" /><path d="M-64 6 Q-72 -26 -38 -24 L-22 -20 V38 H-52 Q-66 32 -64 6z" fill="#2b3a5c" /><g transform="translate(74 -20)"><Tete r={30} /></g></>
  ),
  tutu: (
    <><path d="M-9 40 L-16 92 M9 40 L44 78 L8 86" stroke="#f3c7a4" strokeWidth="14" strokeLinecap="round" fill="none" /><path d="M-22 -8h44l-4 44h-36z" fill="#3b8cff" /><path d="M-56 48 Q0 8 56 48 Q0 64 -56 48z" fill="#ff8fbd" /><path d="M-20 0 Q-54 -40 -10 -84 M20 0 Q54 -40 10 -84" stroke="#f3c7a4" strokeWidth="12" fill="none" strokeLinecap="round" /><g transform="translate(0 -36)"><Tete r={29} /></g></>
  ),
  allonge: (
    <><path d="M-20 20 L-92 34 M-20 10 L-70 -20 L-104 8" stroke="#2b3a5c" strokeWidth="18" strokeLinecap="round" fill="none" /><path d="M-36 -8 Q20 -30 52 -6 V34 H-34z" fill="#3b8cff" /><path d="M50 26 L84 40 L78 4" stroke="#f3c7a4" strokeWidth="13" strokeLinecap="round" fill="none" /><text x="96" y="-24" fontSize="34">🌹</text><g transform="translate(72 -18)"><Tete r={29} /></g></>
  ),
};

function Quentin({ x, y, k, pose, trouve }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} data-quentin>
      {POSES[pose]}
      {trouve && <circle r="120" fill="none" stroke="#e8203f" strokeWidth="11" strokeDasharray="754"><animate attributeName="stroke-dashoffset" from="754" to="0" dur=".5s" fill="freeze" /></circle>}
    </g>
  );
}

/** Rangées de foule ; `sauf` laisse la place où Quentin dépasse. */
function foule(rangees, sauf) {
  const l = [];
  let i = 0;
  for (const { y, k, n, dec = 0 } of rangees) {
    for (let c = 0; c < n; c++, i++) {
      const x = ((c + 0.5 + dec) / n) * 1000 + ((i * 29) % 23) - 11;
      const yy = y + ((i * 17) % 21) - 10;
      if (Math.abs(x - sauf.x) < sauf.dx && Math.abs(yy - sauf.y) < sauf.dy) continue;
      l.push({ x, y: yy, k, i });
    }
  }
  return l;
}

const Enseigne = ({ x, y, t, c, h = 150 }) => <g><rect x={x} y={y} width="54" height={h} rx="7" fill={c} stroke="#fff" strokeWidth="3" />{[...t].map((l, i) => <text key={i} x={x + 27} y={y + 42 + i * 45} textAnchor="middle" fontSize="36" fontWeight="700" fill="#fff">{l}</text>)}</g>;
const Lanterne = ({ x, y }) => <g><path d={`M${x} ${y - 40}v20`} stroke="#6b2a2a" strokeWidth="3" /><ellipse cx={x} cy={y} rx="27" ry="21" fill="#e8434f" /><path d={`M${x - 12} ${y - 20}h24M${x - 12} ${y + 20}h24`} stroke="#f2c14e" strokeWidth="6" /><path d={`M${x} ${y + 22}v20`} stroke="#f2c14e" strokeWidth="4" /></g>;

function Seoul(q) {
  const f = foule([{ y: 560, k: 0.72, n: 13 }, { y: 660, k: 0.85, n: 11, dec: 0.3 }, { y: 780, k: 1, n: 9 }, { y: 910, k: 1.15, n: 8, dec: 0.25 }], { x: 700, y: 700, dx: 70, dy: 75 });
  return (
    <>
      <rect width="1000" height="1000" fill="#2c2350" /><circle cx="820" cy="110" r="48" fill="#ffe6b8" />
      <path d="M0 330 L170 210 L330 320 L500 190 L690 330 L850 230 L1000 320V600H0z" fill="#443a74" /><path d="M494 190v-90h12v90zM484 126h32v22h-32z" fill="#ffd0e0" />
      {[[0, 260, "#6d4d8f"], [170, 320, "#8a4d86"], [350, 280, "#5b5aa0"], [540, 340, "#a5527f"], [710, 270, "#5f4b92"], [870, 310, "#8b4f8c"]].map(([x, y, c], i) => <g key={x}><rect x={x} y={y} width="180" height={620 - y} fill={c} />{Array.from({ length: 9 }, (_, j) => <rect key={j} x={x + 78 + (j % 3) * 30} y={y + 22 + Math.floor(j / 3) * 48} width="19" height="30" fill={(i + j) % 3 ? "#ffe08a" : "#3a2f63"} />)}</g>)}
      <Enseigne x={12} y={290} t="떡볶이" c="#e8434f" /><Enseigne x={182} y={350} t="고양이" c="#ff7fb0" /><Enseigne x={362} y={305} t="노래방" c="#3f7fe0" /><Enseigne x={552} y={365} t="서울" c="#e8434f" h={106} /><Enseigne x={722} y={295} t="카페" c="#37a58d" h={106} /><Enseigne x={882} y={335} t="치킨" c="#f08a2f" h={106} />
      <rect y="560" width="1000" height="440" fill="#5a4b78" />
      {f.filter((p) => p.y < 700).map((p) => <Personne key={p.i} {...p} />)}
      <Quentin x={700} y={712} k={0.8} pose="tutu" {...q} />
      {f.filter((p) => p.y >= 700).map((p) => <Personne key={p.i} {...p} />)}
      <Chat x={90} y={955} k={0.9} /><Chat x={560} y={960} c="#f0a35a" k={0.8} />
    </>
  );
}

function Campagne(q) {
  const f = foule([{ y: 500, k: 0.6, n: 10 }, { y: 640, k: 0.8, n: 9, dec: 0.3 }, { y: 800, k: 1, n: 7 }, { y: 920, k: 1.1, n: 7, dec: 0.3 }], { x: 235, y: 800, dx: 125, dy: 90 });
  const buisson = (x, y, k) => <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M-90 40 Q-110 -20 -60 -26 Q-46 -74 0 -58 Q48 -76 62 -26 Q110 -18 90 40z" fill="#4d8a4a" /><g fill="#ff9fc2"><circle cx="-50" cy="-4" r="8" /><circle cx="6" cy="-28" r="8" /><circle cx="48" cy="8" r="8" /></g></g>;
  return (
    <>
      <rect width="1000" height="1000" fill="#cfe9e6" /><circle cx="170" cy="120" r="56" fill="#fff1c4" />
      <path d="M0 340 Q80 100 190 270 Q290 40 420 290 Q530 90 640 280 Q770 60 860 270 Q940 150 1000 300V600H0z" fill="#8fbfae" /><path d="M0 400 Q250 290 500 390 T1000 370V620H0z" fill="#6fa77f" />
      {[440, 520, 600, 690, 790, 900].map((y, i) => <path key={y} d={`M0 ${y} Q250 ${y - 34} 500 ${y} T1000 ${y - 8}V1000H0z`} fill={["#a9c96b", "#97bd60", "#b5d278", "#9cc264", "#aecd70", "#93b95c"][i]} />)}
      {[[700, 330], [80, 380]].map(([x, y]) => <g key={x}><path d={`M${x} ${y}h190v110h-190z`} fill="#f3e3c6" /><path d={`M${x - 34} ${y + 10} Q${x + 30} ${y - 12} ${x + 95} ${y - 64} Q${x + 160} ${y - 12} ${x + 224} ${y + 10}z`} fill="#a63d3d" /><path d={`M${x + 74} ${y + 40}h42v70h-42z`} fill="#7a4630" /><Lanterne x={x + 36} y={y + 52} /><Lanterne x={x + 154} y={y + 52} /></g>)}
      {f.filter((p) => p.y < 700).map((p) => <Personne chapeau key={p.i} {...p} />)}
      <g transform="translate(560 610)"><path d="M-80 30h160l-22 60h-116z" fill="#555" /><ellipse cy="30" rx="82" ry="20" fill="#f0a63a" /><text x="-46" y="22" fontSize="50">🥟🌶️</text><path d="M-40 0q-16 -30 4 -52M10 -4q-16 -30 4 -52M50 0q-16 -30 4 -52" stroke="#fff" strokeWidth="7" fill="none" opacity=".7" /></g>
      <Quentin x={235} y={778} k={0.86} pose="quatrePattes" {...q} />
      {buisson(168, 836, 0.95)}{buisson(330, 868, 0.6)}{buisson(760, 760, 0.8)}{buisson(930, 660, 0.7)}{buisson(480, 780, 0.6)}
      {f.filter((p) => p.y >= 700).map((p) => <Personne chapeau key={p.i} {...p} />)}
      <Chat x={630} y={930} c="#f0a35a" /><Chat x={440} y={945} k={0.8} /><text x="850" y="600" fontSize="60">🐓</text><text x="40" y="650" fontSize="56">🦆</text>
    </>
  );
}

function CafeChats(q) {
  const chats = ["#fff", "#f0a35a", "#8d8792", "#3e3840", "#f3dcc0"];
  const f = foule([{ y: 610, k: 0.85, n: 9 }, { y: 890, k: 1.12, n: 7, dec: 0.2 }], { x: 610, y: 610, dx: 0, dy: 0 });
  return (
    <>
      <rect width="1000" height="1000" fill="#ffd3e0" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 118} width="59" height="560" fill="#ffc3d6" />)}
      <rect y="700" width="1000" height="300" fill="#e9b48c" />
      <rect x="370" y="60" width="260" height="96" rx="48" fill="#e65a7d" /><text x="500" y="126" textAnchor="middle" fontSize="52" fontWeight="700" fill="#fff">猫咪咖啡</text>
      {[Array.from({ length: 10 }, (_, i) => i), Array.from({ length: 9 }, (_, i) => i + 3)].map((r, l) => <g key={l}>{r.map((i, c) => (l === 1 && (c === 6 || c === 7)) || <Chat key={c} x={60 + c * 98 + l * 40} y={218 + l * 170} k={0.92} c={chats[(i * 3 + l) % 5]} />)}{l === 1 && <Quentin x={740} y={404} k={0.72} pose="allonge" {...q} />}<rect y={264 + l * 170} width="1000" height="20" fill="#a8623f" /></g>)}
      {[60, 170, 860, 930].map((x) => <Lanterne key={x} x={x} y={70} />)}
      <Chat x={640} y={398} k={0.8} c="#f0a35a" />
      {f.filter((p) => p.y < 750).map((p) => <Personne key={p.i} {...p} />)}
      {[150, 500, 850].map((x, i) => <g key={x}><ellipse cx={x} cy="760" rx="122" ry="36" fill="#fff" /><path d={`M${x - 8} 790h16v80h-16z`} fill="#a8623f" /><text x={x - 86} y="762" fontSize="52">{["🧋🍡", "🍰🍵", "🍓🧋"][i]}</text><Chat x={x + 72} y={724} k={0.7} c={chats[i + 1]} /></g>)}
      {f.filter((p) => p.y >= 750).map((p) => <Personne key={p.i} {...p} />)}
    </>
  );
}

export const SCENES = [{ nom: "Séoul, 23 h", Dessin: Seoul }, { nom: "La campagne chinoise", Dessin: Campagne }, { nom: "Le café des chats", Dessin: CafeChats }];
