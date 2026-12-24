"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { media } from "../../lib/medias";
import { jouer } from "../../lib/son";
import s from "./india.module.css";
import { India, Saucisson, Zenyatta } from "./Personnages";
import { Pompe, Traction } from "./Sport";

const MIAM = [["🍔", "Burger"], ["🫕", "Raclette"], [<Saucisson key="s" />, "Saucisson"], ["🍕", "Pizza"], ["🍟", "Frites"], ["🍫", "Chocolat"], ["🍩", "Donut"], ["🧇", "Gaufre"], ["🌭", "Hot-dog"], ["🍰", "Gâteau"], ["🧀", "Fromage"], ["🍭", "Sucette"], ["🥐", "Croissant"], ["🌮", "Tacos"]].map(([img, nom]) => ({ img, nom, bon: true }));
const BEURK = [["🥦", "Brocoli"], ["🥕", "Carotte"], ["🥬", "Chou"], ["🥗", "Salade"], ["🍎", "Pomme"], ["🥒", "Concombre"], ["🍅", "Tomate"], ["🌱", "Graines"]].map(([img, nom]) => ({ img, nom, bon: false }));
const OBJECTIF = 10;
const CASES = 8;
const MIN_BONS = 4;

function piocher(presents, bon) {
  const libres = (bon ? MIAM : BEURK).filter((a) => !presents.some((p) => p?.nom === a.nom));
  return libres[Math.floor(Math.random() * libres.length)];
}
function plateauInitial() {
  const p = [];
  for (let i = 0; i < CASES; i++) p.push(piocher(p, i % 2 === 0));
  return p.sort(() => Math.random() - 0.5);
}

function Repas({ suite }) {
  const [plateau, setPlateau] = useState(plateauInitial);
  const [bons, setBons] = useState(0);
  const [humeur, setHumeur] = useState("ok");
  const [mot, setMot] = useState("");
  const [vol, setVol] = useState(null);
  const minuteur = useRef();
  useEffect(() => () => clearTimeout(minuteur.current), []);

  function donner(i, ev) {
    if (bons >= OBJECTIF) return;
    const a = plateau[i];
    const r = ev.currentTarget.getBoundingClientRect();
    setVol({ img: a.img, x: r.left + r.width / 2, y: r.top + r.height / 2, id: ev.timeStamp });
    setPlateau((p) => {
      const n = [...p];
      const autres = p.filter((_, j) => j !== i);
      n[i] = piocher(p, autres.filter((x) => x.bon).length < MIN_BONS || Math.random() < 0.45);
      return n;
    });
    clearTimeout(minuteur.current);
    jouer("croque");
    if (a.bon) {
      const n = bons + 1;
      setBons(n);
      setHumeur("joie");
      setMot(["Miam !", "Encore !", "Trop bon !", "J'adore !"][n % 4]);
      jouer("applaudit");
      minuteur.current = setTimeout(n >= OBJECTIF ? suite : () => { setHumeur("ok"); setMot(""); }, n >= OBJECTIF ? 1700 : 1000);
    } else {
      setHumeur("beurk");
      setMot("Beurk, un truc healthy !");
      jouer("faux");
      minuteur.current = setTimeout(() => { setHumeur("ok"); setMot(""); }, 1300);
    }
  }

  return (
    <div className={s.repas}>
      <header>
        <h2>Nourris India sans qu'elle explose !</h2>
        <p>Si tu lui donnes un aliment qu'elle n'aime pas, elle ne sera pas contente, attention !</p>
        <div className={s.jauge} role="progressbar" aria-valuenow={bons} aria-valuemax={OBJECTIF}><i style={{ width: `${bons * 10}%` }} /></div>
      </header>
      <motion.div className={s.india} animate={humeur === "beurk" ? { x: [0, -16, 16, -10, 10, 0] } : humeur === "joie" ? { y: [0, -18, 0] } : {}} transition={{ duration: 0.45 }}>
        <India rondeur={bons} humeur={humeur} />
        {mot && <motion.b className={s.mot} key={mot + bons} initial={{ scale: 0 }} animate={{ scale: 1 }}>{mot}</motion.b>}
      </motion.div>
      <div className={s.plateau}>
        {plateau.map((a, i) => (
          <motion.button key={i} whileTap={{ scale: 0.88 }} onClick={(e) => donner(i, e)} data-bon={a.bon}>
            <motion.span key={a.nom} initial={{ scale: 0 }} animate={{ scale: 1 }}>{a.img}</motion.span>{a.nom}
          </motion.button>
        ))}
      </div>
      {vol && (
        <motion.span key={vol.id} className={s.vol} initial={{ left: vol.x, top: vol.y, scale: 1, opacity: 1 }} animate={{ left: "50%", top: "38%", scale: 0.4, opacity: 0 }} transition={{ duration: 0.42 }}>{vol.img}</motion.span>
      )}
    </div>
  );
}

function Rencontre({ suite }) {
  const [etape, setEtape] = useState(0);
  const photo = media("louis");
  const textes = ["Oh ! C'est Louis de LNGSHOT !!", "India essaye de sauter de joie pour le rejoindre…", "…mais elle est bien trop ronde pour bouger !", "Louis est parti. India est déterminée : direction la salle de sport !"];
  return (
    <div className={s.histoire}>
      <AnimatePresence>
        {etape < 3 && (
          <motion.div className={s.louis} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 400, opacity: 0 }} transition={{ type: "spring", duration: 0.9 }}>
            <p>India, t'es là ? Je fais une rencontre avec mes fans les plus fidèles, viens !</p>
            {photo ? <img src={photo} alt="Louis" /> : <span>🕺</span>}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div key={etape} className={s.india}
        animate={etape === 1 ? { y: [0, -14, 0, -20, 0, -8, 0] } : etape === 2 ? { rotate: [0, -7, 7, -5, 5, 0] } : {}} transition={{ duration: 1.3 }}>
        <India rondeur={10} humeur={etape < 2 ? "joie" : etape === 2 ? "beurk" : "ok"} />
      </motion.div>
      <div className={s.dialogue}>
        <p>{textes[etape]}</p>
        <button className={s.bouton} onClick={() => { jouer(etape === 1 ? "faux" : "pop"); etape < 3 ? setEtape(etape + 1) : suite(); }}>{etape < 3 ? "Suite" : "On roule !"}</button>
      </div>
      <small className={s.credit}>Photo : TenAsia, via Wikimedia Commons, CC BY 4.0</small>
    </div>
  );
}

function Roulade({ suite }) {
  useEffect(() => {
    const stop = jouer("roule");
    const t = setTimeout(suite, 3000);
    return () => { clearTimeout(t); stop(); };
  }, [suite]);
  return (
    <div className={s.route}>
      <div className={s.enseigne}>💪 SALLE DE SPORT</div>
      <motion.div className={s.boule} initial={{ x: "-40vw", rotate: 0 }} animate={{ x: "88vw", rotate: 1080 }} transition={{ duration: 2.9, ease: "easeIn" }}><India rondeur={10} humeur="ok" /></motion.div>
    </div>
  );
}

const EXERCICES = [
  { id: "tractions", nom: "Tractions", ordre: "Tire !" },
  { id: "pompes", nom: "Pompes", ordre: "Pousse !" },
  { id: "tapis", nom: "Tapis de course", ordre: "Cours !" },
];
const DUREE_EXO = 10; // secondes d'effort
const ELAN = 0.55; // secondes d'effort gagnées à chaque appui

function Sport({ suite }) {
  const [exo, setExo] = useState(0);
  const [temps, setTemps] = useState(0);
  const [actif, setActif] = useState(false);
  const [reps, setReps] = useState(0);
  const elan = useRef(0);
  const e = EXERCICES[exo];
  const fini = temps >= DUREE_EXO;

  // Le chrono n'avance que tant qu'on continue d'appuyer.
  useEffect(() => {
    if (fini) return;
    let avant = performance.now();
    let cadre;
    const boucle = (t) => {
      const dt = Math.min(0.1, (t - avant) / 1000);
      avant = t;
      const enCours = elan.current > 0;
      if (enCours) { elan.current -= dt; setTemps((x) => Math.min(DUREE_EXO, x + dt)); }
      setActif(enCours);
      cadre = requestAnimationFrame(boucle);
    };
    cadre = requestAnimationFrame(boucle);
    return () => cancelAnimationFrame(cadre);
  }, [fini, exo]);

  useEffect(() => {
    if (!fini) return;
    jouer("bon");
    const t = setTimeout(() => {
      if (exo === EXERCICES.length - 1) return suite();
      elan.current = 0;
      setReps(0); setTemps(0); setExo(exo + 1);
    }, 1200);
    return () => clearTimeout(t);
  }, [fini, exo, suite]);

  const rondeur = Math.max(0, 10 * (1 - (exo + temps / DUREE_EXO) / EXERCICES.length));
  const haut = reps % 2;
  const humeur = fini ? "joie" : "ok";

  return (
    <div className={s.gym}>
      <header>
        <h2>{e.nom}</h2>
        <p>Appuie sans t'arrêter !</p>
        <strong className={s.chrono} data-actif={actif}>{Math.ceil(DUREE_EXO - temps)} s</strong>
      </header>
      <div className={s.agres} data-exo={e.id} data-actif={actif}>
        {e.id === "tractions" && <Traction rondeur={rondeur} haut={!!haut} humeur={humeur} />}
        {e.id === "pompes" && <Pompe rondeur={rondeur} haut={!haut} humeur={humeur} />}
        {e.id === "tapis" && (
          <>
            <motion.div className={s.sportive} initial={false} animate={{ y: haut ? "-5%" : "0%", rotate: haut ? 5 : -5 }} transition={{ duration: 0.16 }}>
              <India rondeur={rondeur} humeur={humeur} />
            </motion.div>
            <i />
          </>
        )}
      </div>
      <button className={`${s.bouton} ${s.effort}`} disabled={fini} onPointerDown={() => { elan.current = ELAN; setReps((r) => r + 1); jouer("effort"); }}>
        {fini ? "Bravo !" : e.ordre}
      </button>
    </div>
  );
}

function Zen({ suite }) {
  useEffect(() => jouer("zen"), []);
  return (
    <div className={s.histoire} data-zen="true">
      <motion.div className={s.zen} initial={{ y: -300, opacity: 0 }} animate={{ y: [0, -14, 0], opacity: 1 }} transition={{ y: { repeat: Infinity, duration: 4 }, opacity: { duration: 1 } }}><Zenyatta /></motion.div>
      <div className={s.india}><India rondeur={0} humeur="joie" /></div>
      <div className={s.dialogue}><p>« Bravo, je suis fier de toi. »</p><button className={s.bouton} onClick={suite}>Merci maître !</button></div>
    </div>
  );
}

const SUITE = [Repas, Rencontre, Roulade, Sport, Zen];

export default function JeuIndia({ gagner }) {
  const [n, setN] = useState(0);
  const suivant = useRef(() => setN((x) => x + 1)).current;
  const Scene = SUITE[n];
  return <Scene key={n} suite={n === SUITE.length - 1 ? gagner : suivant} />;
}
