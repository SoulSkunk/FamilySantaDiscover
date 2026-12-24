// Dans le BON ordre. `son` : joué quand on touche la carte. `photo` : public/medias/<photo>, sinon `img` en secours.
import { media } from "../../lib/medias";

const image = (photo, secours, cadrage = "center") => {
  const url = media(photo);
  return url ? { photo: url, cadrage } : { img: secours };
};

export const CARTES = [
  { id: "parfum", nom: "Son", son: "quentin-parfum" },
  { id: "toreup", nom: "Son", son: "quentin-toreup" },
  { id: "queue", nom: "Image", ...image("quentin-scene-3", "🧍🧍🍾🧍", "50% 40%") },
  { id: "shatta", nom: "Son", son: "quentin-shatta" },
  { id: "fumoir", nom: "Son", son: "quentin-fumoir" },
  { id: "pote", nom: "Image", ...image("quentin-scene-6", "👨😍💃😍👨", "50% 35%") },
  { id: "verre", nom: "Image", ...image("quentin-scene-7", "🥃💊") },
  { id: "vomi", nom: "Son", son: "quentin-vomi" },
  { id: "voiture", nom: "Image", ...image("quentin-scene-9", "😈🚗💨", "50% 55%") },
  { id: "lit", nom: "Image", ...image("quentin-scene-10", "🛏️⛓️😱", "50% 42%") },
];
