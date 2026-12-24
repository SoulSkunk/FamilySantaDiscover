/** Chihuahua assis. humeur : "content" | "triste" */
export default function Chihuahua({ poil, clair, ombre, humeur = "content", taches, ...props }) {
  const triste = humeur === "triste";
  return (
    <svg viewBox="0 0 200 220" {...props}>
      <path d="M142 176 q42 -6 34 -46" fill="none" stroke={ombre} strokeWidth="13" strokeLinecap="round">
        {!triste && <animateTransform attributeName="transform" type="rotate" values="-8 142 176;14 142 176;-8 142 176" dur=".4s" repeatCount="indefinite" />}
      </path>
      <path d="M62 206 q-8 -86 38 -88 q46 2 38 88 z" fill={poil} />
      <path d="M80 204 q0 -66 20 -68 q20 2 20 68 z" fill={clair} />
      <ellipse cx="78" cy="206" rx="19" ry="10" fill={clair} /><ellipse cx="122" cy="206" rx="19" ry="10" fill={clair} />
      <g style={{ transform: triste ? "translateY(8px)" : "none", transition: "transform .3s" }}>
        <g style={{ transformOrigin: "60px 62px", transform: triste ? "rotate(-52deg)" : "none", transition: "transform .3s" }}>
          <path d="M50 82 Q8 44 20 4 Q66 14 82 50 Z" fill={poil} /><path d="M52 70 Q26 42 29 17 Q58 28 70 51 Z" fill="#e7a99b" />
        </g>
        <g style={{ transformOrigin: "140px 62px", transform: triste ? "rotate(52deg)" : "none", transition: "transform .3s" }}>
          <path d="M150 82 Q192 44 180 4 Q134 14 118 50 Z" fill={poil} /><path d="M148 70 Q174 42 171 17 Q142 28 130 51 Z" fill="#e7a99b" />
        </g>
        <path d="M100 36 C146 34 158 66 154 88 C150 116 126 134 100 134 C74 134 50 116 46 88 C42 66 54 34 100 36Z" fill={poil} />
        {taches && <path d="M100 36 C146 34 158 66 154 88 C152 102 146 112 138 119 C118 100 112 66 100 36Z" fill={taches} />}
        <ellipse cx="100" cy="110" rx="27" ry="21" fill={clair} />
        <circle cx="73" cy="84" r="14" fill="#1d120d" /><circle cx="127" cy="84" r="14" fill="#1d120d" />
        <circle cx="77" cy="79" r="5" fill="#fff" /><circle cx="131" cy="79" r="5" fill="#fff" />
        {triste && <g stroke={clair} strokeWidth="5" strokeLinecap="round"><path d="M58 68 L80 60" /><path d="M142 68 L120 60" /></g>}
        <path d="M90 99 h20 q0 12 -10 12 q-10 0 -10 -12z" fill="#241612" />
        {triste ? <path d="M89 124 q11 -9 22 0" fill="none" stroke="#241612" strokeWidth="3.5" strokeLinecap="round" />
          : <><path d="M86 113 q7 8 14 0 q7 8 14 0" fill="none" stroke="#241612" strokeWidth="3.5" strokeLinecap="round" /><path d="M95 118 h10 v8 a5 5 0 0 1 -10 0z" fill="#ef7f86" /></>}
      </g>
      <path d="M70 134 q30 16 60 0" fill="none" stroke="#b3262e" strokeWidth="8" strokeLinecap="round" /><circle cx="100" cy="146" r="7" fill="#e8b84a" />
    </svg>
  );
}
