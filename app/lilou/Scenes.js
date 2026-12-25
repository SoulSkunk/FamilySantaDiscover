// Les six décors « Où est Quentin ? ». Les images sont rendues en 3D par scripts/lilou/decors.py,
// qui écrit aussi zones.json : la place de Quentin et de ses sosies dans l'image, de 0 à 1.
import { media } from "../../lib/medias";
import zones from "./zones.json";

const TEXTES = [
  { nom: "L'arène des Cancres", titre: "La magicienne la plus bête du royaume", texte: "Il a raté tous ses sorts, mais sa robe est repassée.", indice: "une robe turquoise, une baguette et zéro neurone",
    sosie: "Presque ! Mais elle, elle sait lancer un sort." },
  { nom: "La base des Bras Cassés", titre: "Le médecin tout bronzé", texte: "Trois semaines à la plage, zéro patient sauvé.", indice: "cherche un infirmier orange qui revient de vacances",
    sosie: "Raté, lui a vraiment son diplôme." },
  { nom: "La boîte de nuit", titre: "La reine du dancefloor", texte: "Personne n'a demandé. Tout le monde a regardé.", indice: "ça remue du short jaune, bandeau rose sur la tête",
    sosie: "Beau déhanché, mais c'est pas le sien." },
  { nom: "Le Paradis des Minous", titre: "Monsieur Cocooning", texte: "« Chuuut, je suis en pause matcha. »", indice: "un plaid rose avec une tasse verte dedans",
    sosie: "Un autre fan de matcha. Quentin fait moins bien semblant d'être un chat." },
  { nom: "Le village hanok", titre: "La plus belle du village", texte: "Il a pris la robe de mamie. Mamie la cherche encore.", indice: "une robe rouge, une veste jaune et une grande natte",
    sosie: "Attention, tu viens de déranger une vraie princesse." },
  { nom: "Séoul, à l'heure de pointe", titre: "Perdu dans la foule", texte: "« Excusez-moi, la poule la plus proche, c'est par où ? »", indice: "pull bleu, casque blanc, et il fait coucou",
    sosie: "Même pull, mais lui, il sait où il va." },
];

export const SCENES = TEXTES.map((t, i) => ({ ...t, ...zones[i], image: media(`lilou-scene-${i + 1}`), portrait: media(`lilou-quentin-${i + 1}`), musique: `lilou-musique-${i + 1}` }));
export const TETE = media("quentin-tete");
