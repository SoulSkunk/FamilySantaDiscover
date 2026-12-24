"use client";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import Chihuahua from "../../components/Chihuahua";
import { aboyer } from "../../lib/aboie";
import { jouer } from "../../lib/son";
import Balade from "./Balade";
import s from "./corinne.module.css";
import Meuble, { NOMS_MEUBLES } from "./Meubles";

const CHIENS = {
  noir: { poil: "#35302f", clair: "#b98a5e", ombre: "#231f1e" },
  marron: { poil: "#a8693a", clair: "#ecd0a8", ombre: "#85502a" },
  gris: { poil: "#f4efe8", clair: "#ffffff", ombre: "#c4bdb5", taches: "#a29c98" },
};
const NOMS = Object.keys(CHIENS);
const CACAS = [[14, 66], [33, 84], [48, 64], [63, 86], [78, 68], [90, 88]];
const RAYON = 75; // distance (px) à laquelle on touche un caca
const FROTTAGE = 330; // distance (px) à frotter pour enlever un caca
const PSHITS = 2; // coups de désinfectant avant de pouvoir frotter

function Nettoyage({ suite, dire }) {
  const zone = useRef(null);
  const main = useRef(null);
  const geste = useRef(null); // { x, y, mode } du doigt en cours
  const sonA = useRef(0);
  const [cacas, setCacas] = useState(CACAS.map(() => ({ pshit: 0, frotte: 0 })));
  const [outil, setOutil] = useState(null);
  const propres = cacas.filter((c) => c.frotte >= 1).length;
  const fini = propres === CACAS.length;

  useEffect(() => {
    if (!fini) return;
    aboyer();
    const t = setTimeout(suite, 1100);
    return () => clearTimeout(t);
  }, [fini, suite]);

  function position(ev) {
    const r = zone.current.getBoundingClientRect();
    const x = ev.clientX - r.left;
    const y = ev.clientY - r.top;
    main.current.style.transform = `translate(${x}px, ${y}px)`;
    const i = CACAS.findIndex(([cx, cy], k) => cacas[k].frotte < 1 && Math.hypot(x - (cx / 100) * r.width, y - (cy / 100) * r.height) < RAYON);
    return { x, y, i };
  }
  function poser(ev) {
    const { x, y, i } = position(ev);
    const sec = i >= 0 && cacas[i].pshit < PSHITS;
    geste.current = { x, y, mode: sec ? "pshit" : "sopalin" };
    setOutil(sec ? "pshit" : "sopalin");
    if (!sec) return;
    jouer("pshit");
    const n = cacas[i].pshit + 1;
    setCacas((l) => l.map((c, k) => (k === i ? { ...c, pshit: n } : c)));
    dire(n < PSHITS ? "Encore un petit pshit !" : "Maintenant, frotte avec le sopalin !");
  }
  function bouger(ev) {
    const g = geste.current;
    if (!g) return;
    const { x, y, i } = position(ev);
    const d = Math.min(120, Math.hypot(x - g.x, y - g.y));
    g.x = x;
    g.y = y;
    if (g.mode !== "sopalin" || i < 0 || !d) return;
    if (cacas[i].pshit < PSHITS) { dire("Beurk ! D'abord le désinfectant."); return; }
    setCacas((l) => l.map((c, k) => (k === i ? { ...c, frotte: Math.min(1, c.frotte + d / FROTTAGE) } : c)));
    if (ev.timeStamp - sonA.current > 130) { sonA.current = ev.timeStamp; jouer("frotte"); }
  }
  const lever = () => { geste.current = null; };

  return (
    <div ref={zone} className={s.frotte} onPointerDown={poser} onPointerMove={bouger} onPointerUp={lever} onPointerCancel={lever}>
      {CACAS.map(([x, y], i) => {
        const { pshit, frotte } = cacas[i];
        return (
          <div key={i} className={s.caca} data-propre={frotte >= 1} style={{ left: `${x}%`, top: `${y}%` }}>
            {pshit > 0 && frotte < 1 && <i className={s.mousse} style={{ opacity: (pshit / PSHITS) * (1 - frotte * 0.6) }}>🫧</i>}
            <span style={{ opacity: 1 - frotte * 0.85, transform: `scale(${1 - frotte * 0.5})` }}>{frotte >= 1 ? "✨" : "💩"}</span>
          </div>
        );
      })}
      <div ref={main} className={s.outil} data-visible={!!outil}>
        {outil === "pshit" ? (
          <svg key={cacas.map((c) => c.pshit).join("")} className={s.flacon} viewBox="0 0 160 170">
            <g className={s.jet} fill="#9fd8ea"><circle cx="16" cy="30" r="6" /><circle cx="4" cy="44" r="5" /><circle cx="24" cy="50" r="7" /><circle cx="8" cy="64" r="6" /><circle cx="28" cy="68" r="4" /></g>
            <path d="M48 26h48q18 0 20 20v14H78V46H48z" fill="#b3262e" /><path d="M62 46q-2 22 -14 26" stroke="#7d1a20" strokeWidth="9" fill="none" strokeLinecap="round" />
            <path d="M80 60h34q26 22 26 48v46q0 12 -12 12H70q-12 0 -12 -12v-46q0 -26 22 -48z" fill="#d6eef5" /><path d="M58 108h82v36H58z" fill="#3f9b8c" /><text x="99" y="132" textAnchor="middle" fontSize="17" fontWeight="700" fill="#fff">PROPRE</text>
          </svg>
        ) : (
          <svg className={s.sopalin} viewBox="0 0 140 140">
            <path d="M14 20 Q40 8 70 16 T126 14 Q134 44 126 70 T128 124 Q98 134 70 126 T16 128 Q8 98 16 70 T14 20z" fill="#fffdf8" stroke="#e3dccf" strokeWidth="3" />
            <g fill="none" stroke="#e9e1d3" strokeWidth="3"><path d="M20 48q50 10 104 0M20 94q50 10 104 0M50 18q8 52 0 106M94 16q8 52 0 108" /></g>
            <path d="M44 62q12 -22 34 -10t24 18q-6 26 -32 22t-26 -30z" fill="#7a4a28" opacity={(propres / CACAS.length) * 0.75} />
          </svg>
        )}
      </div>
    </div>
  );
}

/* ---- Cache-cache ---- */
const FUITE = 3; // les chiens changent de cachette toutes les 3 erreurs
const RATES = ["Personne ici…", "Juste un vieux jouet.", "Une chaussette ?!", "Des croquettes. Mais pas de chien.", "Raté !", "Rien… à part des poils."];
const EVASIONS = 1; // le premier chien trouvé file entre les doigts

const auHasard = (l) => l[Math.floor(Math.random() * l.length)];
function placer(noms, interdits = []) {
  const libres = NOMS_MEUBLES.filter((m) => !interdits.includes(m)).sort(() => Math.random() - 0.5);
  return Object.fromEntries(noms.map((n, i) => [n, libres[i]]));
}

function CacheCache({ suite, dire }) {
  const [ou, setOu] = useState(() => placer(NOMS)); // chien -> meuble
  const [trouves, setTrouves] = useState([]);
  const [ouvert, setOuvert] = useState(null); // { id, texte?, chien?, fuit? }
  const [fremit, setFremit] = useState(null);
  const erreurs = useRef(0);
  const evasions = useRef(0);
  const minuteur = useRef(null);
  useEffect(() => () => clearTimeout(minuteur.current), []);

  useEffect(() => { dire(`Oups, ils se sont cachés ! Trouve-les pour les sortir\u00a0: ${trouves.length} / 3`); }, [trouves.length, dire]);
  useEffect(() => {
    if (trouves.length < 3) return;
    const t = setTimeout(suite, 1500);
    return () => clearTimeout(t);
  }, [trouves.length, suite]);

  // Seul indice : de temps en temps, une cachette occupée frémit un court instant.
  useEffect(() => {
    let fin;
    const t = setInterval(() => {
      const reste = NOMS.filter((n) => !trouves.includes(n));
      if (!reste.length) return;
      setFremit(ou[auHasard(reste)]);
      fin = setTimeout(() => setFremit(null), 450);
    }, 4200);
    return () => { clearInterval(t); clearTimeout(fin); };
  }, [ou, trouves]);

  function fouiller(id) {
    if (ouvert || trouves.some((n) => ou[n] === id)) return;
    aboyer();
    const chien = NOMS.find((n) => ou[n] === id);
    const caches = NOMS.filter((n) => !trouves.includes(n));
    const pris = trouves.map((n) => ou[n]);
    if (chien && evasions.current < EVASIONS) {
      evasions.current += 1;
      setOuvert({ id, chien, fuit: true, texte: "Il s'est échappé !" });
      minuteur.current = setTimeout(() => { setOu((o) => ({ ...o, ...placer(caches, [...pris, id]) })); setOuvert(null); }, 1300);
    } else if (chien) {
      setTrouves([...trouves, chien]);
    } else {
      erreurs.current += 1;
      const bougent = erreurs.current % FUITE === 0;
      setOuvert({ id, texte: bougent ? "Des petites pattes… Ils ont bougé !" : auHasard(RATES) });
      minuteur.current = setTimeout(() => { if (bougent) setOu((o) => ({ ...o, ...placer(caches, pris) })); setOuvert(null); }, bougent ? 1500 : 850);
    }
  }

  return NOMS_MEUBLES.map((id, i) => {
    const trouve = trouves.find((n) => ou[n] === id);
    const ici = ouvert?.id === id ? ouvert : null;
    const chien = trouve ?? ici?.chien;
    return (
      <motion.button key={id} aria-label={`Regarder : ${id}`} data-chien={NOMS.find((n) => ou[n] === id) ?? ""} className={s.cachette}
        style={{ left: `${13 + (i % 4) * 24.6}%`, top: `${43 + Math.floor(i / 4) * 21.5}%`, zIndex: ici ? 5 : 2 }} onClick={() => fouiller(id)}
        initial={{ opacity: 0, x: "-50%", y: "-50%" }} animate={{ opacity: 1, x: "-50%", y: "-50%", rotate: ici ? [0, -7, 7, -3, 0] : fremit === id ? [0, 2.5, -2.5, 0] : 0 }} transition={{ duration: 0.35 }}>
        {chien && <span className={s.cache} data-fuit={!!ici?.fuit}><Chihuahua {...CHIENS[chien]} /></span>}
        <Meuble id={id} />
        {ici?.texte && <span className={s.bulle}>{ici.texte}</span>}
      </motion.button>
    );
  });
}

export default function JeuCorinne({ gagner }) {
  const [phase, setPhase] = useState("facoco");
  const [gronde, setGronde] = useState(0);
  const [bulle, setBulle] = useState(null);
  const [consigne, setConsigne] = useState("");
  const versDispute = useCallback(() => { setConsigne("Un des enfants a mangé son caca, dispute le bon !"); setPhase("dispute"); }, []);
  const versBalade = useCallback(() => { setConsigne("Allez, tout le monde dehors !"); setPhase("balade"); }, []);

  useEffect(() => (phase === "facoco" ? jouer("corinne-facoco") : undefined), [phase]);

  function disputer(nom) {
    if (gronde >= 3) return;
    aboyer();
    if (nom !== "marron") { setBulle({ nom, texte: "C'est pas moi !" }); return; }
    const n = gronde + 1;
    setGronde(n);
    setBulle({ nom, texte: ["Mmh ? J'ai rien mangé…", "Bon… juste un petit bout.", "Pardon maman 🥺"][n - 1] });
    if (n === 3) setTimeout(() => { setBulle(null); setPhase("cache"); }, 1900);
  }

  return (
    <div className={s.appart} data-phase={phase}>
      <div className={s.fenetre}>❄</div>
      <div className={s.cadre}>🐕</div>
      {consigne && <motion.p key={phase} className={s.consigne} initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{consigne}</motion.p>}

      {phase === "facoco" && (
        <>
          {CACAS.map(([x, y], i) => <div key={i} className={s.caca} style={{ left: `${x}%`, top: `${y}%` }}><span>💩</span></div>)}
          <div className={s.centre}>
            <motion.p className={s.cri} initial={{ scale: 0 }} animate={{ scale: [0, 1.15, 1], rotate: [0, -3, 2, 0] }} transition={{ duration: 0.6 }}>
              Facoco, ils ont fait caca les chiens !
            </motion.p>
            <button className={s.bouton} onClick={() => { aboyer(); setConsigne("Un coup de désinfectant d'abord : touche un caca !"); setPhase("nettoyage"); }}>J'arrive…</button>
          </div>
        </>
      )}
      {phase === "nettoyage" && <Nettoyage suite={versDispute} dire={setConsigne} />}

      {phase === "dispute" && (
        <div className={s.rang}>
          {NOMS.map((nom, i) => (
            <motion.button key={nom} className={s.chien} aria-label={`Chien ${nom}`} onClick={() => disputer(nom)}
              initial={{ y: 200, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.12, type: "spring" }} whileTap={{ scale: 0.94 }}>
              <AnimatePresence>{bulle?.nom === nom && <motion.span key={bulle.texte} className={s.bulle} initial={{ scale: 0, x: "-50%" }} animate={{ scale: 1, x: "-50%" }} exit={{ scale: 0, x: "-50%" }}>{bulle.texte}</motion.span>}</AnimatePresence>
              <Chihuahua {...CHIENS[nom]} humeur={nom === "marron" && gronde > 0 ? "triste" : "content"} />
            </motion.button>
          ))}
        </div>
      )}
      {phase === "cache" && <CacheCache suite={versBalade} dire={setConsigne} />}
      {phase === "balade" && <Balade chiens={NOMS.map((n) => CHIENS[n])} fin={gagner} />}
    </div>
  );
}
