// Positions fixes (pas de Math.random) : le HTML statique et le navigateur doivent être identiques.
export default function Decor({ elements, nombre = 14, sens = "tombe", taille = 34 }) {
  return (
    <div aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: nombre }, (_, i) => (
        <span
          key={i}
          className="flotteur"
          style={{
            "--anim": sens,
            "--x": `${(i * 37 + 5) % 97}%`,
            "--y": `${(i * 23 + 8) % 90}vh`,
            "--t": `${taille * (0.7 + ((i * 7) % 10) / 12)}px`,
            "--d": `${13 + ((i * 5) % 11)}s`,
            "--r": `${-((i * 31) % 23)}s`,
          }}
        >
          {elements[i % elements.length]}
        </span>
      ))}
    </div>
  );
}
