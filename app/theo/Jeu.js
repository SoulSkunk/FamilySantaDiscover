"use client";
import { AnimatePresence, animate, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { media } from "../../lib/medias";
import { jouer, precharger } from "../../lib/son";
import { creerEffets } from "./effets";
import s from "./theo.module.css";

const NUMERO = 23;

function Choix({ options, repondre }) {
  return (
    <div className={s.choix} data-n={options.length}>
      {options.map((o) => (
        <motion.button key={o.nom} whileTap={{ scale: 0.95 }} onClick={() => repondre(o.reponse, o.wasted)}>
          {o.img && <span>{o.img}</span>}{o.nom}
        </motion.button>
      ))}
    </div>
  );
}

function Matin({ repondre }) {
  const [v, setV] = useState("");
  return (
    <form className={s.matin} onSubmit={(e) => { e.preventDefault(); if (v.trim()) { document.activeElement?.blur(); repondre(`« ${v.trim()} »… Un vrai homme, y'a pas à dire.`); } }}>
      <textarea aria-label="Ta réponse" value={v} onChange={(e) => setV(e.target.value)} placeholder="Raconte-nous tout…" rows={3} maxLength={140} />
      <button className={s.bouton} disabled={!v.trim()}>Valider</button>
    </form>
  );
}

const DUREE_JOINT = 4;
function Joint({ repondre }) {
  const [p, setP] = useState(0);
  const [tire, setTire] = useState(false);
  const fini = p >= 1;
  useEffect(() => {
    if (!tire || fini) return;
    let avant = performance.now();
    const t = setInterval(() => {
      const la = performance.now();
      const dt = (la - avant) / 1000;
      avant = la;
      setP((x) => Math.min(1, x + dt / DUREE_JOINT));
    }, 50);
    const stop = jouer("vent");
    return () => { clearInterval(t); stop(); };
  }, [tire, fini]);
  useEffect(() => {
    if (!fini) return;
    jouer("tousse");
    const t = setTimeout(() => repondre("Chill bro… tout va bien."), 1700);
    return () => clearTimeout(t);
  }, [fini, repondre]);
  const bout = 420 - p * 230;
  return (
    <div className={s.joint} data-tire={tire && !fini} onPointerDown={() => setTire(true)} onPointerUp={() => setTire(false)} onPointerCancel={() => setTire(false)} onPointerLeave={() => setTire(false)}>
      <svg viewBox="0 0 460 170">
        <path d={`M40 92 L${bout} 74 L${bout} 122 L40 108Z`} fill="#f4efe2" /><path d="M40 92 L120 88 L120 111 L40 108Z" fill="#c9a26a" />
        <path d={`M${bout} 74 l16 4 q8 20 0 40 l-16 4z`} fill="#777" /><ellipse cx={bout} cy="98" rx="7" ry="24" fill={tire && !fini ? "#ff5a1f" : "#a8431f"} />
      </svg>
      {(tire || fini) && Array.from({ length: fini ? 14 : 5 }, (_, i) => <i key={i} style={{ left: `${fini ? (i * 29) % 90 : 62 - p * 30 + i * 2}%`, animationDelay: `${i * 0.18}s` }} />)}
      <p>{fini ? "Pfffff…" : tire ? "Tire… tire…" : "Maintiens ton doigt appuyé pour tirer une taffe"}</p>
    </div>
  );
}

const DUREE_TIR = 30;
const TIRS = ["tir-1", "tir-2", "tir-3", "tir-4"]; // vrais enregistrements de pistolet
const BOUCHE = 0.97; // hauteur de la bouche du canon dans l'image de l'arme
function Tir({ repondre }) {
  const zone = useRef(null);
  const cibles = useRef([]);
  const etat = useRef([]);
  const score = useRef(0);
  const [aff, setAff] = useState({ score: 0, reste: DUREE_TIR });
  const [impacts, setImpacts] = useState([]);
  const scene = useRef(null);
  const toile = useRef(null);
  const arme = useRef(null);
  const effets = useRef(null);
  const nTir = useRef(0);

  useEffect(() => {
    precharger(TIRS);
    effets.current = creerEffets(toile.current);
    const ajuster = () => effets.current.taille();
    window.addEventListener("resize", ajuster);
    return () => window.removeEventListener("resize", ajuster);
  }, []);

  useEffect(() => {
    const placer = () => ({ x: Math.random(), y: Math.random(), vx: (0.45 + Math.random() * 0.45) * (Math.random() < 0.5 ? -1 : 1), vy: (0.3 + Math.random() * 0.4) * (Math.random() < 0.5 ? -1 : 1), vire: 0.4 + Math.random() * 0.7 });
    etat.current = [placer(), placer(), placer(), placer()];
    const debut = performance.now();
    let avant = debut;
    let cadre;
    const boucle = (t) => {
      const dt = Math.min(0.05, (t - avant) / 1000);
      avant = t;
      const { clientWidth: w, clientHeight: h } = zone.current;
      etat.current.forEach((c, i) => {
        if (c.touche) { Object.assign(c, placer()); c.touche = false; }
        c.x += c.vx * dt; c.y += c.vy * dt; c.vire -= dt;
        if (c.x < 0 || c.x > 1) { c.vx *= -1; c.x = Math.min(1, Math.max(0, c.x)); }
        if (c.y < 0 || c.y > 1) { c.vy *= -1; c.y = Math.min(1, Math.max(0, c.y)); }
        if (c.vire < 0) { if (Math.random() < 0.5) c.vx *= -1; else c.vy *= -1; c.vire = 0.4 + Math.random() * 0.7; }
        const el = cibles.current[i];
        el.style.transform = `translate(${c.x * (w - el.offsetWidth)}px, ${c.y * (h - el.offsetHeight)}px)`;
      });
      effets.current?.dessiner(dt);
      const reste = DUREE_TIR - (t - debut) / 1000;
      setAff((a) => (a.reste === Math.ceil(reste) && a.score === score.current ? a : { score: score.current, reste: Math.max(0, Math.ceil(reste)) }));
      if (reste > 0) cadre = requestAnimationFrame(boucle);
      else repondre(`${score.current} cible${score.current > 1 ? "s" : ""} ! ${score.current < 15 ? "Même Quentin tire mieux…" : score.current < 36 ? "Pas mal, soldat." : "Machine de guerre !"}`);
    };
    cadre = requestAnimationFrame(boucle);
    return () => cancelAnimationFrame(cadre);
  }, [repondre]);

  function tirer(ev) {
    jouer(TIRS[nTir.current++ % TIRS.length]);
    const r = zone.current.getBoundingClientRect();
    const i = cibles.current.indexOf(ev.target.closest("[data-cible]"));
    if (i >= 0) { score.current += 1; etat.current[i].touche = true; }
    setImpacts((l) => [...l.slice(-7), { id: ev.timeStamp, x: ev.clientX - r.left, y: ev.clientY - r.top, ok: i >= 0 }]);

    // L'arme suit le doigt, recule, et tout le stand tremble.
    const b = scene.current.getBoundingClientRect();
    const cx = ev.clientX - b.left;
    const cy = ev.clientY - b.top;
    const { offsetWidth: la, offsetHeight: ha } = arme.current;
    const ax = b.width * 0.5 + (cx - b.width * 0.5) * 0.55;
    const bas = b.height;
    const angle = Math.max(-0.6, Math.min(0.6, Math.atan2(cx - ax, bas - cy)));
    const pos = `translate(${ax - la / 2}px, 0)`;
    arme.current.style.transform = `${pos} rotate(${angle}rad)`;
    arme.current.animate([{ transform: `${pos} rotate(${angle}rad) translateY(26px) scale(1.07)` }, { transform: `${pos} rotate(${angle}rad)` }], { duration: 170, easing: "ease-out" });
    effets.current.tir(ax + Math.sin(angle) * ha * BOUCHE, bas - Math.cos(angle) * ha * BOUCHE, cx, cy, i >= 0);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) scene.current.animate([{ transform: "translate(-5px, 6px)" }, { transform: "translate(4px, -4px)" }, { transform: "translate(-2px, 2px)" }, { transform: "none" }], 150);
  }

  return (
    <div className={s.tir}>
      <div className={s.hud}><b>{aff.reste} s</b><b>{aff.score} pts</b></div>
      <div ref={scene} className={s.pas}>
      <div ref={zone} className={s.stand} onPointerDown={tirer}>
        {[0, 1, 2, 3].map((i) => <div key={i} data-cible ref={(el) => { cibles.current[i] = el; }} className={s.cible} />)}
        {impacts.map((p) => <span key={p.id} className={s.impact} style={{ left: p.x, top: p.y }}>{p.ok ? "+1" : "✕"}</span>)}
      </div>
      <img ref={arme} className={s.pistolet} src={media("theo-pistolet")} alt="" draggable={false} />
      <canvas ref={toile} className={s.effets} />
      </div>
    </div>
  );
}

function Roue({ repondre }) {
  const [n, setN] = useState(0);
  const [etat, setEtat] = useState("pret");
  const anim = useRef(null);
  const minuteur = useRef(null);
  useEffect(() => () => { anim.current?.stop(); clearTimeout(minuteur.current); }, []);
  function lancer() {
    setEtat("tourne");
    let dernier = -1;
    // 6 tours de 1 à 100, puis arrêt en douceur sur le numéro.
    anim.current = animate(0, 600 + NUMERO, {
      duration: 6.5, ease: [0.12, 0.75, 0.2, 1],
      onUpdate: (v) => { const k = Math.round(v); if (k !== dernier) { dernier = k; setN(k); jouer("tic"); } },
      onComplete: () => { jouer("jackpot"); setEtat("gagne"); minuteur.current = setTimeout(() => { jouer("victoire"); setEtat("arme"); }, 2300); },
    });
  }
  const num = (k) => ((k - 1 + 1000) % 100) + 1;
  if (etat === "arme") {
    return (
      <motion.div className={s.arme} initial={{ scale: 0, rotate: -12 }} animate={{ scale: 1, rotate: -2 }} transition={{ type: "spring", bounce: 0.5 }}>
        <small>Récompense</small><strong>New weapon unlocked</strong><span>🔒 ➜ 🔓</span>
        <button className={s.bouton} onClick={() => repondre("Garde ça en tête, on en reparle à la fin…")}>Continuer</button>
      </motion.div>
    );
  }
  return (
    <div className={s.roue}>
      <p>Ton chiffre est le <b>{NUMERO}</b>. Si tu tombes dessus, une surprise t'attend ! <em>(1 chance sur 100)</em></p>
      <div className={s.rouleau} data-gagne={etat === "gagne"}>
        {[-2, -1, 0, 1, 2].map((d) => <span key={d} data-d={Math.abs(d)}>{num(n + d)}</span>)}
      </div>
      {etat === "pret" && <button className={s.bouton} onClick={lancer}>🎰 Tenter ma chance</button>}
      {etat === "tourne" && <h3>Allez, allez…</h3>}
      {etat === "gagne" && <h3>NOOON ! LE {NUMERO} !!!</h3>}
    </div>
  );
}

function Dab({ repondre }) {
  const [n, setN] = useState(null);
  useEffect(() => {
    if (n === null) return;
    jouer(n ? "tic" : "applaudit");
    const t = setTimeout(() => (n ? setN(n - 1) : repondre("Tu t'en es très bien sorti, mon ami.")), n ? 900 : 2400);
    return () => clearTimeout(t);
  }, [n, repondre]);
  const dab = n === 0;
  return (
    <div className={s.dab} data-flash={dab}>
      <svg viewBox="0 0 300 300" stroke="#fff" strokeLinecap="round" fill="none">
        <path d="M150 145 V215 M150 215 L112 285 M150 215 L190 285" strokeWidth="24" />
        <motion.path strokeWidth="21" initial={false} animate={{ d: dab ? "M150 150 L84 112 L22 72" : "M150 150 L112 190 L104 236" }} />
        <motion.circle r="33" fill="#ffb52e" stroke="none" initial={false} animate={{ cx: dab ? 172 : 150, cy: dab ? 106 : 88 }} />
        <motion.path strokeWidth="21" initial={false} animate={{ d: dab ? "M150 150 L216 128 L142 88" : "M150 150 L188 190 L196 236" }} />
      </svg>
      {n === null ? <button className={s.bouton} onClick={() => setN(3)}>Je suis prêt</button> : <strong>{dab ? "DAB !" : n}</strong>}
    </div>
  );
}

const QUESTIONS = [
  { q: "Pour commencer, tu préfères jouer Jason ou Lucia ?", options: [{ nom: "Jason", img: "🧔🏻", reponse: "Le classique. Il assure tes arrières." }, { nom: "Lucia", img: "💃🏽", reponse: "Évidemment. On a tous compris pourquoi." }] },
  { q: "Tous les matins, comment tu commences bien ta journée ?", Comp: Matin },
  { q: "Qui est ton meilleur ami ?", options: [{ nom: "Xavier", reponse: "Xavier valide. Claude est un peu vexé." }, { nom: "Matteo", reponse: "Matteo valide. Claude est un peu vexé." }, { nom: "Kylian", reponse: "Bonne réponse ! Kylian a vu ton choix." }, { nom: "Claude", reponse: "Je le savais. Moi aussi je t'aime, Théo. — Claude" }] },
  { q: "En cas d'invasion zombie, quelle arme tu choisirais ?", options: [{ nom: "Lance-grenades", img: "💣", reponse: "Subtil. Les voisins vont adorer." }, { nom: "Marteau", img: "🔨", reponse: "À l'ancienne. Respect." }, { nom: "44 Magnum", img: "🤠", reponse: "Six balles, la classe, et après tu cours." }, { nom: "Couteau papillon", img: "🔪", reponse: "Tu vas surtout te couper un doigt." }] },
  { q: "Fume ce pétard, chill bro.", Comp: Joint },
  { q: "T'es un vrai tireur ? Entraîne-toi !", Comp: Tir, pret: "30 secondes. Des cibles qui bougent. Bonne chance." },
  { q: "La question de la chance", Comp: Roue },
  { q: "Margot Robbie voit que tu viens de gagner au casino. Elle s'approche et essaye de te michto. Tu acceptes ou tu refuses ?", options: [{ nom: "J'accepte", img: "💋", reponse: "Adieu les gains du casino. Aucun regret." }, { nom: "Je refuse", img: "🧊", reponse: "Menteur. Mais on note l'effort." }] },
  { q: "Quand une femme fait la femme, comment tu réagis ?", options: [{ nom: "Je m'en fous, je suis féministe", reponse: "Ta mère est fière de toi." }, { nom: "Je m'énerve", reponse: "Respire, soldat. Respire." }, { nom: "Je la tabasse", wasted: true, reponse: "Direct en prison, soldat." }, { nom: "Je bois mon café. Women ☕", reponse: "Un grand classique. Avec ou sans sucre ?" }] },
  { q: "Tu peux nous faire ton meilleur dab ?", Comp: Dab },
];

export default function JeuTheo({ gagner }) {
  const [n, setN] = useState(0);
  const [pret, setPret] = useState(false);
  const [retour, setRetour] = useState(null);
  const repondre = useRef((texte, wasted) => { jouer(wasted ? "faux" : "bon"); setRetour({ texte, wasted }); }).current;
  const { q, options, Comp, pret: avertissement } = QUESTIONS[n];

  function suite() {
    if (n === QUESTIONS.length - 1) return gagner();
    jouer("pop");
    setRetour(null); setPret(false); setN(n + 1);
  }

  return (
    <div className={s.quiz}>
      <header><span>Question {n + 1} / {QUESTIONS.length}</span><b>{"★".repeat(Math.ceil((n + 1) / 2))}<i>{"★".repeat(5 - Math.ceil((n + 1) / 2))}</i></b></header>
      <AnimatePresence mode="wait">
        <motion.div key={`${n}-${!!retour}`} className={s.question} initial={{ x: 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -80, opacity: 0 }} transition={{ duration: 0.22 }}>
          {retour ? (
            <>
              {retour.wasted && <strong className={s.wasted}>BUSTED</strong>}
              <h2>{retour.texte}</h2>
              <button className={s.bouton} onClick={suite}>{n === QUESTIONS.length - 1 ? "Mission terminée" : "Question suivante"}</button>
            </>
          ) : (
            <>
              <h2>{q}</h2>
              {options ? <Choix options={options} repondre={repondre} />
                : avertissement && !pret ? <><p>{avertissement}</p><button className={s.bouton} onClick={() => setPret(true)}>🔫 Go</button></>
                  : <Comp repondre={repondre} />}
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
