// Dans le BON ordre. `son` : joué quand on touche la carte.
const Ceinture = () => (
  <svg viewBox="0 0 120 100"><path d="M8 30 Q60 48 112 30 v16 Q60 64 8 46z" fill="#2a2338" /><path d="M42 50 L56 92 h8 L78 50" fill="#2a2338" /><rect x="50" y="40" width="20" height="18" rx="3" fill="#ffcf3f" />
    {[0, 1, 2, 3].map((l) => [0, 1, 2].map((c) => <rect key={`${l}${c}`} x={42 + c * 12} y={42 + l * 12} width="12" height="12" fill={["#f29bc0", "#c65b8c", "#e07ba8", "#f7b9d3"][(l * 3 + c * 2) % 4]} />))}
    <rect x="16" y="58" width="88" height="17" fill="#e02d3c" transform="rotate(-8 60 66)" /><text x="60" y="71" transform="rotate(-8 60 66)" textAnchor="middle" fontSize="13" fontWeight="900" fill="#fff">CENSURÉ</text></svg>
);
const Botte = () => (
  <svg viewBox="0 0 120 100"><g transform="rotate(9 60 30)"><path d="M50 2h12v18q9 6 9 18v32H41V38q0 -12 9 -18z" fill="#3f9b62" /><rect x="41" y="40" width="30" height="16" fill="#fff3d0" /></g><path d="M30 40h50v28q26 2 30 14v12H30z" fill="#8b5427" /><path d="M28 36h54v11H28z" fill="#6b3d18" /><path d="M28 92h84v6H28z" fill="#2c1a0c" /></svg>
);
const Verre = () => (
  <svg viewBox="0 0 120 100"><path d="M34 14h52l-8 80H42z" fill="#d9f1ff" opacity=".7" /><path d="M37 38h46l-6 53H43z" fill="#ff9d3b" /><g transform="rotate(-24 60 74)"><rect x="46" y="68" width="28" height="13" rx="6.5" fill="#fff" /><path d="M60 68h7.5a6.5 6.5 0 0 1 0 13H60z" fill="#e02d3c" /></g><g fill="#fff"><circle cx="52" cy="56" r="3" /><circle cx="66" cy="50" r="4" /><circle cx="58" cy="44" r="2.5" /></g><text x="99" y="38" fontSize="32" fontWeight="900" fill="#e02d3c">?!</text></svg>
);

export const CARTES = [
  { id: "parfum", img: "🔊", nom: "Pschitt pschitt…", son: "quentin-parfum" },
  { id: "toreup", img: "🔊", nom: "Un son dans la voiture", son: "quentin-toreup" },
  { id: "ceinture", img: <Ceinture />, nom: "Euh… c'est à qui ?" },
  { id: "botte", img: <Botte />, nom: "Bouteille planquée" },
  { id: "shatta", img: "🔊", nom: "Ça bouge fort", son: "quentin-shatta" },
  { id: "alcool", img: "🍾🍹🥃🍻", nom: "Encore un p'tit", son: "quentin-verres" },
  { id: "fumoir", img: "🚬💨", nom: "Le fumoir", son: "tousse" },
  { id: "pote", img: "👨😍💃😍👨", nom: "Ta pote en mission" },
  { id: "verre", img: <Verre />, nom: "GHB ? Drôle de goût…" },
  { id: "vomi", img: "🤮", nom: "Aïe aïe aïe", son: "quentin-vomi" },
  { id: "bain", img: "🛁", nom: "Bonne nuit", son: "quentin-eau" },
];
