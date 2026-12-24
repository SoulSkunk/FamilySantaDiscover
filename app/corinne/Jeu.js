"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Chihuahua from "../../components/Chihuahua";
import { jouer } from "../../lib/son";
import s from "./corinne.module.css";

const CHIENS = {
  noir: { poil: "#35302f", clair: "#b98a5e", ombre: "#231f1e" },
  marron: { poil: "#a8693a", clair: "#ecd0a8", ombre: "#85502a" },
  gris: { poil: "#f4efe8", clair: "#ffffff", ombre: "#c4bdb5", taches: "#a29c98" },
};
const CACAS = [[14, 66], [33, 84], [48, 64], [63, 86], [78, 68], [90, 88]];
const RAYON = 75; // distance (px) à laquelle l'éponge nettoie
const FROTTAGE = 330; // distance (px) à frotter pour enlever un caca

const CACHETTES = [
  { id: "rideau", x: 17, y: 30, chien: null },
  { id: "canape", x: 47, y: 47, chien: "noir" },
  { id: "plante", x: 84, y: 42, chien: null },
  { id: "carton", x: 17, y: 78, chien: "gris" },
  { id: "panier", x: 51, y: 83, chien: null },
  { id: "sapin", x: 82, y: 78, chien: "marron" },
];

function Meuble({ id }) {
  const dessins = {
    rideau: <><rect x="10" y="4" width="180" height="9" rx="4" fill="#7a5636" /><path d="M18 12 h70 q-8 90 4 182 h-80 q12 -90 6 -182z" fill="#c98d6b" /><path d="M182 12 h-70 q8 90 -4 182 h80 q-12 -90 -6 -182z" fill="#c98d6b" /><path d="M38 14v178M62 14v178M138 14v178M162 14v178" stroke="#a96f50" strokeWidth="4" /></>,
    canape: <><rect x="12" y="50" width="176" height="90" rx="26" fill="#a87f59" /><rect x="0" y="86" width="40" height="80" rx="18" fill="#8f6946" /><rect x="160" y="86" width="40" height="80" rx="18" fill="#8f6946" /><rect x="34" y="104" width="132" height="54" rx="12" fill="#c09670" /><path d="M100 106v50" stroke="#9c754f" strokeWidth="3" /><path d="M24 164v18M176 164v18" stroke="#5a3d25" strokeWidth="9" /></>,
    plante: <><path d="M100 140 Q30 110 34 40 Q86 66 100 140Q86 50 104 8 Q128 60 100 140 Q118 60 168 44 Q168 112 100 140" fill="#6f8b5b" /><path d="M100 140Q60 90 44 56M100 140Q104 70 104 24M100 140Q134 88 158 58" stroke="#506b40" strokeWidth="3" fill="none" /><path d="M62 134h76l-12 60h-52z" fill="#c27a4e" /></>,
    carton: <><path d="M20 70h160v118h-160z" fill="#cda06b" /><path d="M20 70l-18 34 18 8zM180 70l18 34 -18 8z" fill="#b5854f" /><path d="M88 70h24v118h-24z" fill="#e2c493" /></>,
    panier: <><ellipse cx="100" cy="126" rx="92" ry="46" fill="#8a5f3b" /><ellipse cx="100" cy="112" rx="78" ry="32" fill="#f0dfc4" /><path d="M10 128q90 70 180 0v18q-90 72 -180 0z" fill="#74502f" /></>,
    sapin: <><path d="M90 160h20v34h-20z" fill="#6b4327" /><path d="M100 4l46 62h-24l40 50h-28l42 52H24l42 -52H38l40 -50H54z" fill="#3f6b4a" /><g fill="#d9a441"><circle cx="86" cy="60" r="7" /><circle cx="122" cy="98" r="7" /><circle cx="70" cy="140" r="7" /></g><g fill="#b3262e"><circle cx="112" cy="50" r="7" /><circle cx="80" cy="102" r="7" /><circle cx="132" cy="146" r="7" /></g></>,
  };
  return <svg viewBox="0 0 200 200">{dessins[id]}</svg>;
}

function Nettoyage({ suite }) {
  const zone = useRef(null);
  const eponge = useRef(null);
  const dernier = useRef(null);
  const sonA = useRef(0);
  const [progres, setProgres] = useState(CACAS.map(() => 0));
  const fini = progres.every((p) => p >= 1);

  useEffect(() => {
    if (!fini) return;
    jouer("bon");
    const t = setTimeout(suite, 1100);
    return () => clearTimeout(t);
  }, [fini, suite]);

  function frotter(ev) {
    const r = zone.current.getBoundingClientRect();
    const x = ev.clientX - r.left;
    const y = ev.clientY - r.top;
    eponge.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    eponge.current.style.opacity = 1;
    if (!dernier.current) { dernier.current = { x, y }; return; }
    const d = Math.min(120, Math.hypot(x - dernier.current.x, y - dernier.current.y));
    dernier.current = { x, y };
    if (!d) return;
    setProgres((ps) => {
      let change = false;
      const n = ps.map((p, i) => {
        const [cx, cy] = CACAS[i];
        if (p >= 1 || Math.hypot(x - (cx / 100) * r.width, y - (cy / 100) * r.height) > RAYON) return p;
        change = true;
        return Math.min(1, p + d / FROTTAGE);
      });
      return change ? n : ps;
    });
    if (ev.timeStamp - sonA.current > 130) { sonA.current = ev.timeStamp; jouer("frotte"); }
  }

  return (
    <div ref={zone} className={s.frotte}
      onPointerDown={(e) => { dernier.current = null; frotter(e); }}
      onPointerMove={(e) => { if (e.buttons || e.pointerType === "touch") frotter(e); }}
      onPointerUp={() => { dernier.current = null; }}>
      {CACAS.map(([x, y], i) => (
        <div key={i} className={s.caca} data-propre={progres[i] >= 1} style={{ left: `${x}%`, top: `${y}%` }}>
          <span style={{ opacity: 1 - progres[i] * 0.85, transform: `scale(${1 - progres[i] * 0.5})` }}>{progres[i] >= 1 ? "✨" : "💩"}</span>
        </div>
      ))}
      <div ref={eponge} className={s.eponge}>🧽</div>
    </div>
  );
}

export default function JeuCorinne({ gagner }) {
  const [phase, setPhase] = useState("facoco");
  const [gronde, setGronde] = useState(0);
  const [bulle, setBulle] = useState(null);
  const [ouvertes, setOuvertes] = useState([]);
  const versDispute = useRef(() => setPhase("dispute")).current;

  useEffect(() => (phase === "facoco" ? jouer("corinne-facoco") : undefined), [phase]);

  const trouves = CACHETTES.filter((c) => c.chien && ouvertes.includes(c.id)).length;
  useEffect(() => {
    if (trouves < 3) return;
    const t = setTimeout(() => setPhase("balade"), 1300);
    return () => clearTimeout(t);
  }, [trouves]);
  useEffect(() => {
    if (phase !== "balade") return;
    const stop = jouer("aboie");
    const t = setTimeout(gagner, 5200);
    return () => { clearTimeout(t); stop(); };
  }, [phase, gagner]);

  function disputer(nom) {
    if (gronde >= 3) return;
    if (nom !== "marron") { jouer("couine"); setBulle({ nom, texte: "C'est pas moi !" }); return; }
    const n = gronde + 1;
    setGronde(n);
    jouer(n < 3 ? "aboie" : "couine");
    setBulle({ nom, texte: ["Mmh ? J'ai rien mangé…", "Bon… juste un petit bout.", "Pardon maman 🥺"][n - 1] });
    if (n === 3) setTimeout(() => { setBulle(null); setPhase("cache"); }, 1900);
  }

  function fouiller(c) {
    if (ouvertes.includes(c.id)) return;
    setOuvertes([...ouvertes, c.id]);
    jouer(c.chien ? "aboie" : "vent");
  }

  const consigne = {
    facoco: "",
    nettoyage: "Frotte avec ton doigt pour tout nettoyer !",
    dispute: "Un des trois a mangé son caca… Dispute le marron !",
    cache: `Oups, ils se sont cachés ! Trouve-les pour les sortir : ${trouves} / 3`,
    balade: "Allez, tout le monde dehors !",
  }[phase];

  return (
    <div className={s.appart} data-dehors={phase === "balade"}>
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
            <button className={s.bouton} onClick={() => { jouer("vent"); setPhase("nettoyage"); }}>J'arrive…</button>
          </div>
        </>
      )}
      {phase === "nettoyage" && <Nettoyage suite={versDispute} />}

      {phase === "dispute" && (
        <div className={s.rang}>
          {["noir", "marron", "gris"].map((nom, i) => (
            <motion.button key={nom} className={s.chien} aria-label={`Chien ${nom}`} onClick={() => disputer(nom)}
              initial={{ y: 200, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.12, type: "spring" }} whileTap={{ scale: 0.94 }}>
              <AnimatePresence>{bulle?.nom === nom && <motion.span key={bulle.texte} className={s.bulle} initial={{ scale: 0, x: "-50%" }} animate={{ scale: 1, x: "-50%" }} exit={{ scale: 0, x: "-50%" }}>{bulle.texte}</motion.span>}</AnimatePresence>
              <Chihuahua {...CHIENS[nom]} humeur={nom === "marron" && gronde > 0 ? "triste" : "content"} />
              {nom === "marron" && gronde < 3 && <i className={s.miettes}>💩</i>}
            </motion.button>
          ))}
        </div>
      )}

      {phase === "cache" && CACHETTES.map((c) => {
        const ouverte = ouvertes.includes(c.id);
        return (
          <motion.button key={c.id} aria-label={`Regarder : ${c.id}`} className={s.cachette} style={{ left: `${c.x}%`, top: `${c.y}%` }} onClick={() => fouiller(c)}
            initial={{ opacity: 0, x: "-50%", y: "-50%" }} animate={{ opacity: 1, x: "-50%", y: "-50%", rotate: ouverte ? [0, -6, 6, -3, 0] : 0 }}>
            {c.chien && <span className={s.cache} data-sorti={ouverte}><Chihuahua {...CHIENS[c.chien]} /></span>}
            <Meuble id={c.id} />
            {ouverte && !c.chien && <span className={s.bulle}>Personne ici…</span>}
          </motion.button>
        );
      })}

      {phase === "balade" && (
        <motion.div className={s.balade} initial={{ x: "-75vw" }} animate={{ x: "105vw" }} transition={{ duration: 5.4, ease: "linear" }}>
          <svg className={s.laisses} viewBox="0 0 600 300" preserveAspectRatio="none"><path d="M60 90 Q170 200 200 215M60 90 Q260 220 350 215M60 90 Q360 240 500 215" fill="none" stroke="#b3262e" strokeWidth="4" /></svg>
          <span className={s.maman}>🚶‍♀️‍➡️</span>
          {["noir", "marron", "gris"].map((n, i) => (
            <motion.div key={n} animate={{ y: [0, -22, 0] }} transition={{ repeat: Infinity, duration: 0.42, delay: i * 0.12 }}><Chihuahua {...CHIENS[n]} /></motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
