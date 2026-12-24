// Les trois scènes « Où est Quentin ? ». Repère : 1000 x 1000, dessinées du fond vers l'avant.
// Quentin a deux planques par scène. Tout ce qui porte data-gag répond par une vanne quand on le touche.
import { media } from "../../lib/medias";

const PEAUX = ["#f7d3b5", "#eebf98", "#d9a274", "#fbdcc4"];
const HAUTS = ["#e65a7d", "#4aa3a2", "#f2b23e", "#7d6bc4", "#ffffff", "#5b8fd6", "#e98a4b", "#4b5a78"];
const CHEVEUX = ["#2b2024", "#4a2f24", "#17141a", "#7a4a2a", "#d86f9b"];

function Personne({ x, y, k, i, chapeau, sosie }) {
  const peau = PEAUX[i % 4];
  const ch = sosie ? "#6b4327" : CHEVEUX[(i * 3) % 5];
  const haut = sosie ? "#3b8cff" : HAUTS[(i * 5 + 1) % 8];
  const accessoire = i % 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${i % 2 ? -k : k} ${k})`} data-gag={sosie ? "Presque ! C'est son cousin moche." : undefined}>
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

export const POSES = {
  quatrePattes: (
    <><path d="M-52 34v38M-22 34v38M34 32v40M56 30v42" stroke="#3568b8" strokeWidth="16" strokeLinecap="round" /><path d="M-64 6 Q-72 -26 -38 -24 L44 -4 Q66 8 58 38 H-52 Q-66 32 -64 6z" fill="#3b8cff" /><path d="M-64 6 Q-72 -26 -38 -24 L-22 -20 V38 H-52 Q-66 32 -64 6z" fill="#2b3a5c" /><path d="M52 24 q16 14 34 4" stroke="#8a5427" strokeWidth="6" fill="none" /><text x="60" y="52" fontSize="28">🔔</text><g transform="translate(74 -20)"><Tete r={30} /></g></>
  ),
  tutu: (
    <><path d="M-9 40 L-16 92 M9 40 L44 78 L8 86" stroke="#f3c7a4" strokeWidth="14" strokeLinecap="round" fill="none" /><path d="M-22 -8h44l-4 44h-36z" fill="#3b8cff" /><path d="M-56 48 Q0 8 56 48 Q0 64 -56 48z" fill="#ff8fbd" /><path d="M-20 0 Q-54 -40 -10 -84 M20 0 Q54 -40 10 -84" stroke="#f3c7a4" strokeWidth="12" fill="none" strokeLinecap="round" /><g transform="translate(0 -36)"><Tete r={29} /></g></>
  ),
  allonge: (
    <><path d="M-20 20 L-92 34 M-20 10 L-70 -20 L-104 8" stroke="#2b3a5c" strokeWidth="18" strokeLinecap="round" fill="none" /><path d="M-36 -8 Q20 -30 52 -6 V34 H-34z" fill="#3b8cff" /><path d="M50 26 L84 40 L78 4" stroke="#f3c7a4" strokeWidth="13" strokeLinecap="round" fill="none" /><text x="92" y="-24" fontSize="34">🌹</text><g transform="translate(72 -18)"><Tete r={29} /></g></>
  ),
  poubelle: (
    <><g transform="translate(0 -26)"><Tete r={30} /></g><path d="M-46 -2 L-60 -34 M46 -2 L60 -34" stroke="#f3c7a4" strokeWidth="12" strokeLinecap="round" /><path d="M-44 0h88l-10 84h-68z" fill="#7d8a90" /><path d="M-50 -6h100v14h-100z" fill="#5f6a70" /><path d="M-18 16l4 58M18 16l-4 58" stroke="#5f6a70" strokeWidth="5" /><text x="-46" y="-52" fontSize="30">🍌</text></>
  ),
  marmite: (
    <><g transform="translate(0 -34)"><Tete r={30} /></g><path d="M-30 8 L-66 -18 M30 8 L66 -18" stroke="#f3c7a4" strokeWidth="14" strokeLinecap="round" /><path d="M-24 -2 q24 14 48 0 v20 h-48z" fill="#f3c7a4" /><ellipse cy="16" rx="82" ry="17" fill="#f0a63a" /><text x="-70" y="22" fontSize="26">🥕</text><text x="40" y="24" fontSize="26">🥬</text><path d="M-82 16 h164 l-22 62 h-120z" fill="#4c4c52" /><path d="M-46 84 q8 -24 16 0 M-8 84 q8 -28 16 0 M30 84 q8 -24 16 0" stroke="#ff7b2f" strokeWidth="9" fill="none" strokeLinecap="round" /></>
  ),
  litiere: (
    <><path d="M-26 -4 Q0 -18 26 -4 L34 42 H-34z" fill="#3b8cff" /><path d="M-30 40 L-46 16 L-20 30 M30 40 L46 16 L20 30" stroke="#f3c7a4" strokeWidth="15" strokeLinecap="round" fill="none" /><path d="M-62 36h124l-10 36h-104z" fill="#e65a7d" /><path d="M-56 36 q56 -14 112 0z" fill="#e6dcc8" /><g transform="translate(0 -32)"><Tete r={30} /><path d="M-26 -22l-2 -26 20 12zM26 -22l2 -26 -20 12z" fill="#fff" stroke="#e65a7d" strokeWidth="4" /><path d="M-22 6l-22 -4M-22 11l-22 4M22 6l22 -4M22 11l22 4" stroke="#33262b" strokeWidth="2.5" /></g></>
  ),
};

function Quentin({ x, y, k, pose, etat }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} data-quentin>
      {POSES[pose]}
      {etat === "trouve" && <circle r="120" fill="none" stroke="#e8203f" strokeWidth="13" strokeDasharray="754"><animate attributeName="stroke-dashoffset" from="754" to="0" dur=".4s" fill="freeze" /></circle>}
    </g>
  );
}
const Gag = ({ x, y, t = 46, e, dit }) => <text x={x} y={y} fontSize={t} textAnchor="middle" data-gag={dit}>{e}</text>;

/** Rangées de foule ; `libres` : zones à laisser dégagées. Un sosie de Quentin tous les `SOSIE` badauds. */
const SOSIE = 13;
function foule(rangees, libres) {
  const l = [];
  let i = 0;
  for (const { y, k, n, dec = 0 } of rangees) {
    for (let c = 0; c < n; c++, i++) {
      const x = ((c + 0.5 + dec) / n) * 1000 + ((i * 29) % 23) - 11;
      const yy = y + ((i * 17) % 21) - 10;
      if (libres.some((z) => Math.abs(x - z.x) < z.dx && Math.abs(yy - z.y) < z.dy)) continue;
      l.push({ x, y: yy, k, i, sosie: i % SOSIE === 5 });
    }
  }
  return l;
}
const Gens = ({ l, de = 0, a = 2000, chapeau }) => l.filter((p) => p.y >= de && p.y < a).map((p) => <Personne key={p.i} chapeau={chapeau} {...p} />);

const Enseigne = ({ x, y, t, c, h = 150 }) => <g><rect x={x} y={y} width="54" height={h} rx="7" fill={c} stroke="#fff" strokeWidth="3" />{[...t].map((l, i) => <text key={i} x={x + 27} y={y + 42 + i * 45} textAnchor="middle" fontSize="36" fontWeight="700" fill="#fff">{l}</text>)}</g>;
const Lanterne = ({ x, y }) => <g><path d={`M${x} ${y - 40}v20`} stroke="#6b2a2a" strokeWidth="3" /><ellipse cx={x} cy={y} rx="27" ry="21" fill="#e8434f" /><path d={`M${x - 12} ${y - 20}h24M${x - 12} ${y + 20}h24`} stroke="#f2c14e" strokeWidth="6" /><path d={`M${x} ${y + 22}v20`} stroke="#f2c14e" strokeWidth="4" /></g>;

function Seoul({ planque, etat }) {
  const f = foule([{ y: 545, k: 0.46, n: 21 }, { y: 612, k: 0.5, n: 20, dec: 0.3 }, { y: 684, k: 0.54, n: 18 }, { y: 760, k: 0.58, n: 17, dec: 0.3 }, { y: 840, k: 0.62, n: 16 }, { y: 925, k: 0.66, n: 15, dec: 0.3 }],
    [{ x: 640, y: 545, dx: 150, dy: 60 }, { x: 180, y: 760, dx: 34, dy: 30 }, { x: 860, y: 684, dx: 60, dy: 34 }, { x: 400, y: 840, dx: 60, dy: 34 }]);
  return (
    <>
      <rect width="1000" height="1000" fill="#2c2350" /><circle cx="820" cy="110" r="48" fill="#ffe6b8" />
      <path d="M0 330 L170 210 L330 320 L500 190 L690 330 L850 230 L1000 320V600H0z" fill="#443a74" /><path d="M494 190v-90h12v90zM484 126h32v22h-32z" fill="#ffd0e0" />
      {[[0, 260, "#6d4d8f"], [170, 320, "#8a4d86"], [350, 280, "#5b5aa0"], [540, 340, "#a5527f"], [710, 270, "#5f4b92"], [870, 310, "#8b4f8c"]].map(([x, y, c], i) => <g key={x}><rect x={x} y={y} width="180" height={620 - y} fill={c} />{Array.from({ length: 9 }, (_, j) => <rect key={j} x={x + 78 + (j % 3) * 30} y={y + 22 + Math.floor(j / 3) * 48} width="19" height="30" fill={(i + j) % 3 ? "#ffe08a" : "#3a2f63"} />)}</g>)}
      <Enseigne x={12} y={290} t="떡볶이" c="#e8434f" /><Enseigne x={182} y={350} t="고양이" c="#ff7fb0" /><Enseigne x={362} y={305} t="노래방" c="#3f7fe0" /><Enseigne x={552} y={365} t="서울" c="#e8434f" h={106} /><Enseigne x={722} y={295} t="카페" c="#37a58d" h={106} /><Enseigne x={882} y={335} t="치킨" c="#f08a2f" h={106} />
      <rect y="540" width="1000" height="460" fill="#5a4b78" />
      <Gens l={f} a={600} />
      {/* le groupe de K-pop… et son quatrième membre */}
      <path d="M500 566h290l16 26H484z" fill="#e65a7d" /><text x="645" y="586" textAnchor="middle" fontSize="19" fontWeight="700" fill="#fff">★ K-POP LIVE ★</text>
      {[[540, 1], [598, 4], [750, 7]].map(([x, n]) => <g key={x} data-gag="Lui, il sait vraiment danser."><Personne x={x} y={524} k={0.5} i={n * 3} /></g>)}
      {planque === 0 && <Quentin x={676} y={520} k={0.44} pose="tutu" etat={etat} />}
      <Gens l={f} de={600} a={740} />
      <Gag x={860} y={704} e="🛵" t={64} dit="Livraison de croquettes, laissez passer !" /><Chat x={856} y={654} k={0.55} c="#f0a35a" />
      {planque === 1 && <Quentin x={180} y={744} k={0.46} pose="poubelle" etat={etat} />}
      <Gens l={f} de={740} a={810} />
      <Gag x={370} y={860} e="👵🏻" t={58} dit="Touche encore mamie et elle sort le sac à main." /><Gag x={428} y={862} e="🤕" dit="Lui, il a touché mamie." />
      <Gens l={f} de={810} />
      <Gag x={90} y={975} e="🐦🐦🐦" t={34} dit="Le gang des pigeons. Baisse les yeux." /><Gag x={640} y={980} e="🧎🏻‍♂️💍🐔" t={42} dit="Laisse, il fait sa demande à une poule." /><Gag x={930} y={985} e="🕺" dit="Il est juste bourré, lui." />
    </>
  );
}

function Campagne({ planque, etat }) {
  const f = foule([{ y: 505, k: 0.4, n: 17 }, { y: 585, k: 0.46, n: 15, dec: 0.3 }, { y: 660, k: 0.5, n: 15 }, { y: 745, k: 0.55, n: 13, dec: 0.3 }, { y: 835, k: 0.6, n: 13 }, { y: 930, k: 0.65, n: 13, dec: 0.3 }],
    [{ x: 200, y: 745, dx: 150, dy: 60 }, { x: 560, y: 640, dx: 110, dy: 60 }, { x: 820, y: 585, dx: 60, dy: 40 }, { x: 760, y: 835, dx: 90, dy: 40 }]);
  const buisson = (x, y, k) => <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M-90 40 Q-110 -20 -60 -26 Q-46 -74 0 -58 Q48 -76 62 -26 Q110 -18 90 40z" fill="#4d8a4a" /><g fill="#ff9fc2"><circle cx="-50" cy="-4" r="8" /><circle cx="6" cy="-28" r="8" /><circle cx="48" cy="8" r="8" /></g></g>;
  return (
    <>
      <rect width="1000" height="1000" fill="#cfe9e6" /><circle cx="170" cy="120" r="56" fill="#fff1c4" />
      <path d="M0 340 Q80 100 190 270 Q290 40 420 290 Q530 90 640 280 Q770 60 860 270 Q940 150 1000 300V600H0z" fill="#8fbfae" /><path d="M0 400 Q250 290 500 390 T1000 370V620H0z" fill="#6fa77f" />
      {[440, 520, 600, 690, 790, 900].map((y, i) => <path key={y} d={`M0 ${y} Q250 ${y - 34} 500 ${y} T1000 ${y - 8}V1000H0z`} fill={["#a9c96b", "#97bd60", "#b5d278", "#9cc264", "#aecd70", "#93b95c"][i]} />)}
      {[[700, 330], [80, 380]].map(([x, y]) => <g key={x}><path d={`M${x} ${y}h190v110h-190z`} fill="#f3e3c6" /><path d={`M${x - 34} ${y + 10} Q${x + 30} ${y - 12} ${x + 95} ${y - 64} Q${x + 160} ${y - 12} ${x + 224} ${y + 10}z`} fill="#a63d3d" /><path d={`M${x + 74} ${y + 40}h42v70h-42z`} fill="#7a4630" /><Lanterne x={x + 36} y={y + 52} /><Lanterne x={x + 154} y={y + 52} /></g>)}
      <Gens l={f} a={620} chapeau />
      <Gag x={820} y={612} e="🐄" t={74} dit="Meuh non, c'est pas lui." /><Gag x={905} y={470} e="🌳" t={96} dit="Occupé ! Un peu d'intimité." /><Gag x={948} y={474} e="🧍🏻‍♂️💦" t={26} dit="Occupé ! Un peu d'intimité." />
      {/* la soupe du chef */}
      <Gag x={470} y={668} e="👨🏻‍🍳" t={62} dit="Le chef goûte. Il manque du Quentin." />
      {planque === 1 ? <Quentin x={570} y={626} k={0.6} pose="marmite" etat={etat} /> : <g data-gag="Soupe du jour : ça mijote…" transform="translate(570 626) scale(.6)"><ellipse cy="16" rx="82" ry="17" fill="#f0a63a" /><text x="-60" y="22" fontSize="30">🥕🥬🍄</text><path d="M-82 16 h164 l-22 62 h-120z" fill="#4c4c52" /></g>}
      <Gens l={f} de={620} a={700} chapeau />
      {/* le troupeau */}
      <Gag x={90} y={752} e="🐖" t={66} dit="Groin ? C'est vexant pour le cochon." /><Gag x={290} y={742} e="🐖" t={60} dit="Un cochon. Je comprends la confusion." />
      {planque === 0 && <Quentin x={186} y={724} k={0.5} pose="quatrePattes" etat={etat} />}
      <Gag x={150} y={806} e="🐖" t={56} dit="Celui-là sent meilleur que Quentin." /><Gag x={250} y={812} e="🐑" t={58} dit="Bêêê. (Non.)" />
      {buisson(336, 800, 0.36)}{buisson(930, 700, 0.5)}{buisson(480, 772, 0.4)}
      <Gens l={f} de={700} a={800} chapeau />
      <Gag x={720} y={862} e="🏃🏻‍♂️" t={58} dit="Au secouuurs !" /><Gag x={800} y={858} e="🦆🦆" t={40} dit="Coin. COIN. On n'a pas fini avec lui." />
      <Gens l={f} de={800} chapeau />
      <Gag x={60} y={975} e="🐓" t={58} dit="Ça, c'est l'ex de Quentin." /><Gag x={540} y={985} e="🤳🏻🐐" t={44} dit="Selfie avec la chèvre. Elle a 2 M d'abonnés." />
    </>
  );
}

function CafeChats({ planque, etat }) {
  const chats = ["#fff", "#f0a35a", "#8d8792", "#3e3840", "#f3dcc0"];
  const f = foule([{ y: 640, k: 0.5, n: 17 }, { y: 730, k: 0.55, n: 15, dec: 0.3 }, { y: 930, k: 0.65, n: 13 }], [{ x: 805, y: 730, dx: 60, dy: 50 }]);
  return (
    <>
      <rect width="1000" height="1000" fill="#ffd3e0" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 118} width="59" height="600" fill="#ffc3d6" />)}
      <rect y="620" width="1000" height="380" fill="#e9b48c" />
      <rect x="370" y="24" width="260" height="84" rx="42" fill="#e65a7d" /><text x="500" y="84" textAnchor="middle" fontSize="48" fontWeight="700" fill="#fff">猫咪咖啡</text>
      {[0, 1, 2, 3].map((l) => (
        <g key={l}>
          {Array.from({ length: 15 }, (_, c) => (l === 2 && (c === 4 || c === 5)) || <g key={c} data-gag={["C'est un chat, Lilou.", "Miaou. (Traduction : non.)", "Il te juge.", "Encore un chat. Tu fais exprès ?"][(c + l) % 4]}><Chat x={38 + c * 66 + (l % 2) * 12} y={174 + l * 112} k={0.58} c={chats[(c * 3 + l) % 5]} /></g>)}
          {l === 2 && (planque === 0 ? <Quentin x={336} y={400} k={0.42} pose="allonge" etat={etat} /> : <><Chat x={308} y={398} k={0.58} /><Chat x={368} y={398} k={0.58} c="#8d8792" /></>)}
          <rect y={203 + l * 112} width="1000" height="13" fill="#a8623f" />
        </g>
      ))}
      <Chat x={292} y={404} k={0.45} c="#3e3840" />
      {[60, 160, 850, 940].map((x) => <Lanterne key={x} x={x} y={56} />)}
      <Gens l={f} a={700} />
      {/* le coin litière */}
      {planque === 1 ? <Quentin x={806} y={716} k={0.5} pose="litiere" etat={etat} /> : <g data-gag="Une litière vide. Pour l'instant." transform="translate(806 716) scale(.5)"><path d="M-62 36h124l-10 36h-104z" fill="#e65a7d" /><path d="M-56 36 q56 -14 112 0z" fill="#e6dcc8" /></g>}
      <Gag x={868} y={768} e="🧻" t={34} dit="Triple épaisseur. On est dans un café chic." />
      <Gens l={f} de={700} a={800} />
      {[150, 500, 850].map((x, i) => <g key={x}><ellipse cx={x} cy="830" rx="112" ry="30" fill="#fff" /><path d={`M${x - 8} 856h16v70h-16z`} fill="#a8623f" /><Gag x={x - 34} y={836} e={["🧋🍡", "🍰🍵", "🍓🧋"][i]} dit="Bas les pattes, c'est réservé." /><g data-gag={["Votre addition : 3 souris.", "Monsieur Moustache, directeur.", "Il a déjà bu ton thé."][i]}><Chat x={x + 62} y={798} k={0.62} c={chats[i + 1]} /></g></g>)}
      <Gens l={f} de={800} />
      <Gag x={330} y={900} e="🙀" t={44} dit="Il a vu Quentin aux toilettes. Il s'en remettra pas." />
    </>
  );
}

export const SCENES = [
  { nom: "Séoul, 23 h", Dessin: Seoul, planques: [
    { pose: "tutu", titre: "Le 4e membre du groupe", texte: "Il a répété la choré toute la nuit. Personne ne lui avait demandé.", indice: "il a toujours rêvé d'être une idole" },
    { pose: "poubelle", titre: "Planque numéro 2 : la poubelle", texte: "« C'est pas ce que tu crois, je cherchais mes clés. »", indice: "ça sent la banane, à gauche" }] },
  { nom: "La campagne chinoise", Dessin: Campagne, planques: [
    { pose: "quatrePattes", titre: "Infiltré dans le troupeau", texte: "La cloche, c'était son idée. La position aussi.", indice: "un des animaux porte un jean" },
    { pose: "marmite", titre: "Quentin aux petits légumes", texte: "« Je croyais que c'était le jacuzzi ! »", indice: "demande au chef ce qu'il y a au menu" }] },
  { nom: "Le café des chats", Dessin: CafeChats, planques: [
    { pose: "allonge", titre: "Peins-moi comme une de tes Françaises", texte: "Les chats ont demandé à changer d'étagère.", indice: "quelqu'un prend la pose sur une étagère" },
    { pose: "litiere", titre: "OCCUPÉ !", texte: "Déguisé en chat jusqu'au bout. Vraiment jusqu'au bout.", indice: "cherche le petit coin" }] },
];
