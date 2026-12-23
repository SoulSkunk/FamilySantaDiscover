// Génère un SVG par cadeau + une planche A4 en PDF, dans le dossier qr/
// Usage : npm run qr -- https://ton-site.vercel.app
import { createWriteStream, mkdirSync, rmSync, writeFileSync } from "node:fs";
import PDFDocument from "pdfkit";
import QRCode from "qrcode";
import { personnes } from "../data/cadeaux.js";

const TAILLE_CM = 4;          // côté imprimé, marge blanche comprise (min. 2,5)
const MARGE = 4;              // marge blanche autour du QR, en modules
const NIVEAU = "H";           // correction d'erreur maximale

const site = (process.argv[2] ?? "").replace(/\/+$/, "");
if (!/^https:\/\/[^/]+$/.test(site)) {
  console.error("Donne l'adresse du site : npm run qr -- https://ton-site.vercel.app");
  process.exit(1);
}

const cm = (v) => (v * 72) / 2.54; // centimètres -> points PDF

rmSync("qr", { recursive: true, force: true });
mkdirSync("qr/svg", { recursive: true });

const pdf = new PDFDocument({ size: "A4", margin: 0 });
pdf.pipe(createWriteStream("qr/planche-A4.pdf"));

const lignes = Object.entries(personnes);
const colonnes = Math.max(...lignes.map(([, p]) => p.cadeaux.length));
if (colonnes > 4 || lignes.length > 5) {
  console.error("La planche est prévue pour 5 personnes et 4 cadeaux maximum.");
  process.exit(1);
}

const cellule = { l: cm(4.7), h: cm(5.4) };
const gauche = (pdf.page.width - colonnes * cellule.l) / 2;
const haut = (pdf.page.height - lignes.length * cellule.h) / 2;

for (const [ligne, [cle, personne]] of lignes.entries()) {
  for (const [i, cadeau] of personne.cadeaux.entries()) {
    const url = `${site}/${cle}?g=${cadeau.id}`;
    const options = { errorCorrectionLevel: NIVEAU, margin: MARGE };

    const svg = await QRCode.toString(url, { ...options, type: "svg" });
    writeFileSync(`qr/svg/${cle}-${i + 1}-${cadeau.id}.svg`, svg);

    // Même QR dessiné en vectoriel dans le PDF
    const { modules } = QRCode.create(url, options);
    const pas = cm(TAILLE_CM) / (modules.size + 2 * MARGE);
    const x = gauche + i * cellule.l;
    const y = haut + ligne * cellule.h;
    const qx = x + (cellule.l - cm(TAILLE_CM)) / 2;
    const qy = y + cm(0.3);

    for (let r = 0; r < modules.size; r++)
      for (let c = 0; c < modules.size; c++)
        if (modules.get(r, c))
          pdf.rect(qx + (c + MARGE) * pas, qy + (r + MARGE) * pas, pas, pas);
    pdf.fill("black");

    pdf.rect(x, y, cellule.l, cellule.h).dash(3, { space: 3 }).lineWidth(0.5).stroke("#bbbbbb").undash();
    pdf.fill("black").fontSize(11)
      .text(`${personne.prenom} - cadeau ${i + 1}`, x, y + cm(4.5), { width: cellule.l, align: "center" });
    console.log(url);
  }
}

pdf.end();
console.log("\nOK : qr/planche-A4.pdf et qr/svg/");
