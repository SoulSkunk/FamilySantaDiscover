"use client";
import { useEffect } from "react";
import { aboyer } from "../../lib/aboie";
import { jouer } from "../../lib/son";
import s from "./corinne.module.css";

/** Chihuahua de profil qui trottine vers la droite. */
function Trotteur({ x, poil, clair, ombre, taches, retard }) {
  const patte = (px, d, c) => <path className={s.patte} style={{ animationDelay: `${d + retard}s`, transformOrigin: `${px}px 62px` }} d={`M${px} 60 v34 h7`} stroke={c} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />;
  return (
    <g transform={`translate(${x} 262)`}>
      <g className={s.trotte} style={{ animationDelay: `${retard}s` }}>
        <path className={s.queue} d="M14 44 Q-10 32 -4 6" stroke={ombre} strokeWidth="8" fill="none" strokeLinecap="round" />
        {patte(24, 0, ombre)}{patte(74, -0.18, ombre)}
        <path d="M10 48 Q12 28 40 30 L76 28 Q94 30 92 52 Q88 74 70 72 L30 74 Q10 72 10 48z" fill={poil} />
        {taches && <path d="M34 30 Q52 28 58 32 Q58 54 44 58 Q30 52 34 30z" fill={taches} />}
        {patte(32, -0.18, poil)}{patte(82, 0, poil)}
        <path d="M74 44 Q80 14 94 12 L112 34 Q104 58 88 60z" fill={poil} />
        <path d="M82 6 Q74 -28 88 -40 Q104 -22 104 4z" fill={ombre} />
        <path d="M80 16 Q82 -8 106 -8 Q126 -6 130 10 L146 18 Q150 28 138 32 L112 36 Q82 36 80 16z" fill={poil} />
        <path d="M94 4 Q92 -28 110 -38 Q122 -16 114 6z" fill={poil} /><path d="M100 0 Q100 -18 109 -27 Q114 -14 110 2z" fill="#e7a99b" />
        <path d="M122 20 L146 18 Q150 28 138 32 L118 34z" fill={clair} /><ellipse cx="146" cy="19" rx="5" ry="4" fill="#241612" />
        <circle cx="121" cy="8" r="6.5" fill="#1d120d" /><circle cx="123" cy="6" r="2.2" fill="#fff" />
        <path d="M130 32 q3 11 9 1" fill="#ef7f86" />
        <path d="M80 38 Q92 50 106 46" stroke="#b3262e" strokeWidth="7" fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
}

/** Maman, brune, manteau et écharpe. */
function Maman() {
  const jambe = (d, c) => <g className={s.jambe} style={{ animationDelay: d }}><path d="M124 214 V326" stroke={c} strokeWidth="25" strokeLinecap="round" /><path d="M120 340 h27" stroke="#5a3522" strokeWidth="23" strokeLinecap="round" /></g>;
  return (
    <g className={s.marche}>
      {jambe("0s", "#2f3850")}{jambe("-.45s", "#3d4867")}
      <path d="M96 62 Q74 76 78 120 Q76 142 90 146 L126 130 L124 70z" fill="#3a2217" />
      <path d="M94 118 Q126 104 152 120 Q164 170 170 240 Q124 256 80 240 Q82 170 94 118z" fill="#b98456" />
      <path d="M134 116 L142 244" stroke="#96653c" strokeWidth="4" /><circle cx="146" cy="160" r="4" fill="#5a3522" /><circle cx="150" cy="194" r="4" fill="#5a3522" />
      <path d="M118 88 h20 v26 h-20z" fill="#eab894" />
      <path d="M100 58 Q100 28 130 28 Q158 30 158 60 L163 71 L157 75 Q156 98 136 99 Q104 98 100 58z" fill="#f6cba9" />
      <path d="M134 22 Q86 14 84 66 Q80 106 92 124 Q108 112 110 78 Q124 64 128 46 Q144 54 158 54 Q158 26 134 22z" fill="#4a2c1d" />
      <circle cx="145" cy="62" r="4" fill="#2a1712" /><path d="M139 53 q7 -4 13 0" stroke="#3a2217" strokeWidth="3" fill="none" /><path d="M140 84 q8 5 13 -2" stroke="#b0424a" strokeWidth="4" fill="none" strokeLinecap="round" /><circle cx="134" cy="77" r="7" fill="#f09a8c" opacity=".5" />
      <path d="M100 108 Q126 128 154 110 L156 124 Q126 142 98 122z" fill="#b3262e" /><path className={s.echarpe} d="M102 116 Q78 122 58 112 L56 130 Q82 140 106 128z" fill="#b3262e" />
      <path d="M116 138 Q132 188 176 196" stroke="#a87448" strokeWidth="23" fill="none" strokeLinecap="round" /><circle cx="184" cy="197" r="12" fill="#f6cba9" />
    </g>
  );
}

const Rue = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    {[[30, "#d9a07a", "#8a4b3a"], [420, "#e6cf9f", "#6b5a78"], [800, "#c9b3a0", "#7a3f3a"]].map(([a, mur, toit]) => (
      <g key={a} transform={`translate(${a} 0)`}><path d="M0 150h200v190H0z" fill={mur} /><path d="M-18 154L100 62l118 92z" fill={toit} /><path d="M-18 154L100 62l118 92q-30 -14 -52 0q-26 -16 -46 0q-24 -14 -44 0q-24 -16 -44 0q-20 -12 -50 0z" fill="#fff" opacity=".9" /><path d="M28 192h44v50H28zM128 192h44v50h-44z" fill="#ffe08a" /><path d="M80 262h42v78H80z" fill="#6b4327" /><circle cx="101" cy="286" r="12" fill="none" stroke="#4f8059" strokeWidth="6" /></g>
    ))}
    {[290, 690, 1080].map((a) => <g key={a} transform={`translate(${a} 0)`}><path d="M-7 280h14v62h-14z" fill="#6b4327" /><path d="M0 120l52 96h-22l36 72h-132l36 -72h-22z" fill="#3f6b4a" /><path d="M0 120l26 48q-26 16 -52 0z" fill="#fff" /></g>)}
  </g>
);

export default function Balade({ chiens, fin }) {
  useEffect(() => {
    aboyer();
    const cris = [1300, 2700, 4300, 5600].map((d) => setTimeout(aboyer, d));
    const vent = jouer("vent", { volume: 0.5 });
    const t = setTimeout(fin, 7600);
    return () => { cris.forEach(clearTimeout); clearTimeout(t); vent(); };
  }, [fin]);
  return (
    <div className={s.dehors}>
      <div className={s.neige} aria-hidden>{Array.from({ length: 26 }, (_, i) => <i key={i} style={{ left: `${(i * 41) % 100}%`, animationDuration: `${4 + (i % 5)}s`, animationDelay: `${-(i * 7) % 9}s`, width: 6 + (i % 4) * 3, height: 6 + (i % 4) * 3 }} />)}</div>
      <svg className={s.promenade} viewBox="0 0 900 420" preserveAspectRatio="xMidYMid meet">
        <g className={s.defile}><Rue x={-300} /><Rue x={900} /></g>
        <path d="M-900 338h2700v90H-900z" fill="#f7fafb" /><path d="M-900 338h2700" stroke="#d6e2e8" strokeWidth="6" />
        <g className={s.pas}>{Array.from({ length: 24 }, (_, i) => <ellipse key={i} cx={-300 + i * 60} cy={384 + (i % 2) * 14} rx="12" ry="4" fill="#d6e2e8" />)}</g>
        <g transform="translate(90 6)">
          <Maman />
          <g fill="none" stroke="#b3262e" strokeWidth="4"><path className={s.laisse} d="M186 197 Q230 300 292 304" /><path className={s.laisse} d="M186 197 Q310 316 442 304" /><path className={s.laisse} d="M186 197 Q390 326 592 304" /></g>
          {chiens.map((c, i) => <Trotteur key={i} x={200 + i * 150} retard={-i * 0.13} {...c} />)}
        </g>
      </svg>
    </div>
  );
}
