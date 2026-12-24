import { motion } from "motion/react";

const RESSORT = { type: "spring", bounce: 0.55, duration: 0.7 };

function TeteAvant({ joue, humeur }) {
  return (
    <>
      <motion.ellipse cx="200" cy="134" ry="62" initial={false} animate={{ rx: joue }} transition={RESSORT} fill="#fbd3b6" />
      <path d="M200 46 C142 46 136 104 140 146 C152 128 160 100 190 82 C222 96 244 116 260 146 C264 104 258 46 200 46Z" fill="#f6d27a" />
      <path d="M190 82 C160 100 152 128 140 146 C132 180 146 220 128 250 C104 226 118 170 124 130 M260 146 C268 180 254 220 272 250 C296 226 282 170 276 130" fill="#f6d27a" />
      <ellipse cx="163" cy="158" rx="13" ry="8" fill="#f59a9a" opacity=".6" /><ellipse cx="237" cy="158" rx="13" ry="8" fill="#f59a9a" opacity=".6" />
      {humeur === "joie" ? (
        <g stroke="#3a2a22" strokeWidth="5" fill="none" strokeLinecap="round"><path d="M166 140 q12 -14 24 0" /><path d="M210 140 q12 -14 24 0" /></g>
      ) : (
        <g>
          {[178, 222].map((x) => <g key={x}><ellipse cx={x} cy="138" rx="13" ry="14" fill="#fff" /><circle cx={x} cy="139" r="9.5" fill="#3f9be0" /><circle cx={x} cy="139" r="4.6" fill="#16303f" /><circle cx={x + 3} cy="135" r="3" fill="#fff" /></g>)}
          <path d="M163 131 q14 -13 28 -2 M209 129 q14 -11 28 2" stroke="#3a2a22" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          {humeur === "beurk" && <path d="M162 116 L190 124 M238 116 L210 124" stroke="#b98a35" strokeWidth="6" strokeLinecap="round" />}
        </g>
      )}
      {humeur === "beurk" ? <path d="M184 178 q16 -14 32 0" stroke="#b0343f" strokeWidth="5" fill="none" strokeLinecap="round" />
        : humeur === "joie" ? <path d="M180 166 h40 q-2 24 -20 24 q-18 0 -20 -24z" fill="#b0343f" />
          : <path d="M184 170 q16 14 32 0" stroke="#d2475a" strokeWidth="6" fill="none" strokeLinecap="round" />}
    </>
  );
}

/** Tête et cheveux seuls, centrés en (200, 134). */
export function Visage({ rondeur = 0, humeur = "ok" }) {
  return (
    <>
      <path d="M200 26 C120 24 118 104 122 160 C124 214 104 238 118 262 C150 270 164 236 200 236 C236 236 250 270 282 262 C296 238 276 214 278 160 C282 104 280 24 200 26Z" fill="#e9bd5a" />
      <path d="M184 190 h32 v34 h-32z" fill="#f3c3a2" />
      <TeteAvant joue={50 + rondeur * 1.2} humeur={humeur} />
    </>
  );
}

/** India de face. rondeur : 0 (fine) à 10 (boule). bras : "bas" | "haut". humeur : "ok" | "joie" | "beurk" */
export function India({ rondeur = 0, bras = "bas", humeur = "ok", ...props }) {
  const g = rondeur / 10;
  const rx = 42 + g * 92;
  const ry = 74 + g * 40;
  const joue = 50 + g * 12;
  const t = RESSORT;
  const ep = 200 - rx * 0.72;
  const dr = 200 + rx * 0.72;
  const mains = bras === "haut" ? [ep - 22, 86, dr + 22, 86] : humeur === "joie" ? [176, 238, 224, 238] : [ep - 42 - g * 26, 290, dr + 42 + g * 26, 290];
  return (
    <svg viewBox="0 0 400 480" {...props}>
      {/* cheveux arrière */}
      <path d="M200 26 C120 24 118 104 122 160 C124 214 104 238 118 262 C150 270 164 236 200 236 C236 236 250 270 282 262 C296 238 276 214 278 160 C282 104 280 24 200 26Z" fill="#e9bd5a" />
      {/* jambes */}
      <motion.g animate={{ y: g * 8 }}>
        <path d="M178 360 v78 M222 360 v78" stroke="#3b5a8c" strokeWidth={30 + g * 18} strokeLinecap="round" />
        <path d="M160 456 h30 M210 456 h30" stroke="#fff" strokeWidth="22" strokeLinecap="round" />
      </motion.g>
      {/* corps */}
      <motion.ellipse cx="200" cy="288" initial={false} animate={{ rx, ry }} transition={t} fill="#c8323f" />
      <motion.ellipse cx="200" cy="300" initial={false} animate={{ rx: rx * 0.62, ry: ry * 0.62 }} transition={t} fill="#fff4e2" opacity=".92" />
      <text x="200" y="314" textAnchor="middle" fontSize="38">🍩</text>
      {/* bras */}
      <motion.path fill="none" stroke="#c8323f" strokeWidth={24 + g * 14} strokeLinecap="round" initial={false} transition={t}
        animate={{ d: `M${ep} 244 L${mains[0]} ${mains[1]}` }} />
      <motion.path fill="none" stroke="#c8323f" strokeWidth={24 + g * 14} strokeLinecap="round" initial={false} transition={t}
        animate={{ d: `M${dr} 244 L${mains[2]} ${mains[3]}` }} />
      <motion.circle r="15" fill="#fbd3b6" initial={false} animate={{ cx: mains[0], cy: mains[1] }} transition={t} />
      <motion.circle r="15" fill="#fbd3b6" initial={false} animate={{ cx: mains[2], cy: mains[3] }} transition={t} />
      {/* tête */}
      <path d="M184 190 h32 v34 h-32z" fill="#f3c3a2" />
      <TeteAvant joue={joue} humeur={humeur} />
    </svg>
  );
}

export function Zenyatta(props) {
  return (
    <svg viewBox="0 0 400 400" {...props}>
      <g>
        <animateTransform attributeName="transform" type="rotate" from="0 200 190" to="360 200 190" dur="14s" repeatCount="indefinite" />
        {Array.from({ length: 9 }, (_, i) => {
          const a = (i / 9) * Math.PI * 2;
          return <g key={i} transform={`translate(${(200 + Math.cos(a) * 165).toFixed(1)} ${(190 + Math.sin(a) * 165).toFixed(1)})`}><circle r="19" fill="#ffd75e" /><circle r="11" fill="#fff6cf" /></g>;
        })}
      </g>
      <path d="M96 318 Q200 270 304 318 Q320 352 200 356 Q80 352 96 318Z" fill="#c69a35" />
      <path d="M152 186 h96 l22 132 h-140z" fill="#8d9aa3" /><path d="M152 186 L248 300 L262 318 h-40z" fill="#d6a63c" />
      <path d="M150 196 Q92 250 138 292 M250 196 Q308 250 262 292" stroke="#76838c" strokeWidth="20" fill="none" strokeLinecap="round" />
      <circle cx="200" cy="292" r="20" fill="#ffd75e" />
      <path d="M200 62 C246 62 252 108 246 142 Q238 184 200 188 Q162 184 154 142 C148 108 154 62 200 62Z" fill="#c9d2d7" />
      <path d="M172 132 h18 M210 132 h18" stroke="#26343c" strokeWidth="6" strokeLinecap="round" /><path d="M186 162 h28" stroke="#7f8c94" strokeWidth="4" />
      {[[180, 88], [200, 88], [220, 88], [180, 104], [200, 104], [220, 104], [190, 118], [200, 74], [210, 118]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill="#58d5e6" />)}
    </svg>
  );
}

export function Saucisson() {
  return (
    <svg viewBox="0 0 100 100" width="1em" height="1em" style={{ display: "block" }}>
      <g transform="rotate(-35 50 50)"><rect x="6" y="32" width="88" height="36" rx="18" fill="#8e3b34" /><path d="M24 32v36M42 32v36M60 32v36" stroke="#f1e2cf" strokeWidth="3" /><ellipse cx="80" cy="50" rx="13" ry="18" fill="#c55a52" /><g fill="#f7dcd2"><circle cx="77" cy="42" r="3" /><circle cx="84" cy="50" r="3" /><circle cx="76" cy="57" r="3" /></g></g>
    </svg>
  );
}
