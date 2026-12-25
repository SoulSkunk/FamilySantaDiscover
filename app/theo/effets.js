// Effets du stand de tir, dessinés sur un canvas : flamme, balle, fumée, étincelles, douilles, impacts.
const alea = (a, b) => a + Math.random() * (b - a);
const MAX_TROUS = 24;

export function creerEffets(canvas) {
  const c = canvas.getContext("2d");
  let grains = [];
  let trous = [];
  let l = 0;
  let h = 0;

  function taille() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    l = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = l * dpr; canvas.height = h * dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  taille();

  const ajoute = (n, f) => { for (let i = 0; i < n; i++) grains.push({ age: 0, ...f(i) }); };
  const fumee = (x, y, n, r) => ajoute(n, () => ({ type: "fumee", x: x + alea(-6, 6), y: y + alea(-6, 6), vx: alea(-26, 26), vy: alea(-85, -25), r: alea(r * 0.5, r), vie: alea(0.7, 1.5), gris: alea(150, 225) | 0 }));
  const feu = (x, y, n, angle, ecart, v) => ajoute(n, () => { const a = angle + alea(-ecart, ecart); const s = alea(v * 0.3, v); return { type: "feu", x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: alea(1.5, 3.6), vie: alea(0.15, 0.45) }; });

  return {
    taille,
    /** Un tir : (x, y) bouche du canon, (cx, cy) point visé, touche : une cible est-elle atteinte ? */
    tir(x, y, cx, cy, touche) {
      const a = Math.atan2(cy - y, cx - x);
      grains.push({ type: "flamme", x, y, a, r: alea(62, 84), tour: alea(0, 1), age: 0, vie: 0.09 }, { type: "balle", x, y, cx, cy, age: 0, vie: 0.09 });
      feu(x, y, 16, a, 0.5, 620);
      fumee(x, y, 9, 26);
      ajoute(1, () => ({ type: "douille", x: x + 14, y: y + 40, vx: alea(150, 260), vy: alea(-430, -320), rot: 0, vr: alea(10, 20), vie: 1.1 }));
      feu(cx, cy, touche ? 26 : 12, a + Math.PI, touche ? 3.1 : 1.1, touche ? 420 : 300);
      fumee(cx, cy, touche ? 6 : 4, 17);
      if (touche) ajoute(12, (i) => { const b = alea(0, 6.3); const s = alea(120, 380); return { type: "eclat", x: cx, y: cy, vx: Math.cos(b) * s, vy: Math.sin(b) * s - 120, rot: b, vr: alea(-14, 14), r: alea(5, 12), vie: alea(0.4, 0.8), couleur: i % 2 ? "#ff3d6e" : "#ffffff" }; });
      else trous = [...trous.slice(1 - MAX_TROUS), { x: cx, y: cy, r: alea(5, 7.5), a: alea(0, 6.3) }];
    },
    dessiner(dt) {
      c.clearRect(0, 0, l, h);
      for (const t of trous) {
        c.save(); c.translate(t.x, t.y); c.rotate(t.a);
        c.strokeStyle = "#0008"; c.lineWidth = 1.5; c.beginPath();
        for (let i = 0; i < 6; i++) { const b = i * 1.05; c.moveTo(0, 0); c.lineTo(Math.cos(b) * t.r * (1.7 + (i % 3) * 0.4), Math.sin(b) * t.r * (1.7 + (i % 3) * 0.4)); }
        c.stroke();
        c.fillStyle = "#6b5a80"; c.beginPath(); c.arc(0, 0, t.r * 1.25, 0, 7); c.fill();
        c.fillStyle = "#08030f"; c.beginPath(); c.arc(0, 0, t.r * 0.85, 0, 7); c.fill();
        c.restore();
      }
      grains = grains.filter((g) => (g.age += dt) < g.vie);
      for (const g of grains) {
        const p = g.age / g.vie;
        if (g.vx !== undefined) { g.x += g.vx * dt; g.y += g.vy * dt; }
        if (g.type === "fumee") {
          const r = g.r * (1 + p * 2.6); const d = c.createRadialGradient(g.x, g.y, 0, g.x, g.y, r);
          d.addColorStop(0, `rgba(${g.gris},${g.gris},${g.gris},${0.42 * (1 - p)})`); d.addColorStop(1, `rgba(${g.gris},${g.gris},${g.gris},0)`);
          g.vx *= 1 - dt * 1.5; c.fillStyle = d; c.fillRect(g.x - r, g.y - r, r * 2, r * 2);
        } else if (g.type === "feu") {
          g.vy += 500 * dt; c.globalCompositeOperation = "lighter"; c.globalAlpha = 1 - p; c.strokeStyle = p < 0.35 ? "#fff3b8" : "#ff8a2a"; c.lineWidth = g.r; c.lineCap = "round";
          c.beginPath(); c.moveTo(g.x, g.y); c.lineTo(g.x - g.vx * 0.022, g.y - g.vy * 0.022); c.stroke();
        } else if (g.type === "flamme") {
          c.globalCompositeOperation = "lighter"; c.save(); c.translate(g.x, g.y); c.rotate(g.a); c.globalAlpha = 1 - p * 0.6;
          const d = c.createRadialGradient(0, 0, 0, 0, 0, g.r * 1.9); d.addColorStop(0, "#ffd98acc"); d.addColorStop(1, "#ff6a0000"); c.fillStyle = d; c.beginPath(); c.arc(0, 0, g.r * 1.9, 0, 7); c.fill();
          for (const [k, col] of [[1, "#ff7a1a"], [0.7, "#ffc23d"], [0.42, "#fffbe6"]]) {
            c.fillStyle = col; c.beginPath();
            for (let i = 0; i < 14; i++) { const b = (i / 14) * Math.PI * 2 + g.tour; const avant = 1 + Math.max(0, Math.cos(b)) * 0.9; const r = g.r * k * (i % 2 ? 0.36 : avant * 0.8); c.lineTo(Math.cos(b) * r, Math.sin(b) * r); }
            c.fill();
          }
          c.restore();
        } else if (g.type === "balle") {
          const q = Math.max(0, p - 0.45); const x1 = g.x + (g.cx - g.x) * Math.min(1, p * 1.5); const y1 = g.y + (g.cy - g.y) * Math.min(1, p * 1.5);
          c.globalCompositeOperation = "lighter"; c.lineCap = "round";
          for (const [e, col] of [[9, "#ff8a2a66"], [3.5, "#fff6cf"]]) { c.strokeStyle = col; c.lineWidth = e; c.beginPath(); c.moveTo(g.x + (g.cx - g.x) * q, g.y + (g.cy - g.y) * q); c.lineTo(x1, y1); c.stroke(); }
        } else {
          g.vy += 1100 * dt; g.rot += g.vr * dt; c.save(); c.translate(g.x, g.y); c.rotate(g.rot);
          if (g.type === "douille") { c.fillStyle = "#d9a441"; c.fillRect(-9, -4, 18, 8); c.fillStyle = "#8f6420"; c.fillRect(-9, -4, 4, 8); c.fillStyle = "#ffe5a0"; c.fillRect(-4, -3, 12, 2); }
          else { c.globalAlpha = 1 - p; c.fillStyle = g.couleur; c.fillRect(-g.r / 2, -g.r / 2, g.r, g.r * 0.7); }
          c.restore();
        }
        c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
      }
    },
  };
}
