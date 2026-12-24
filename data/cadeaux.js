// LE fichier à remplir.
// - Ne change JAMAIS un "id" après impression : c est lui qui est dans le QR code.
// - Un cadeau en trop ? Supprime sa ligne (et ne colle pas son QR).
// - Les messages et les mini-jeux sont dans app/<prénom>/page.js.
// - Le "?g=id" du QR n est pas utilisé par les pages : un QR mène à l espace de la personne.

export const personnes = {
  corinne: {
    prenom: "Corinne",
    cadeaux: [
      { id: "kpket" },
      { id: "shpk8" },
      { id: "dm8x7" },
      { id: "6vhzc" },
    ],
  },
  lilou: {
    prenom: "Lilou",
    cadeaux: [
      { id: "pxmhk" },
      { id: "suxak" },
      { id: "gwmr4" },
      { id: "2a6j4" },
    ],
  },
  quentin: {
    prenom: "Quentin",
    cadeaux: [
      { id: "bvd9h" },
      { id: "7c9eq" },
      { id: "9zzgb" },
      { id: "apd38" },
    ],
  },
  theo: {
    prenom: "Théo",
    cadeaux: [
      { id: "5mkzh" },
      { id: "ga2np" },
      { id: "sb6mh" },
      { id: "t9w46" },
    ],
  },
  india: {
    prenom: "India",
    cadeaux: [
      { id: "dbv2x" },
      { id: "cqjkz" },
      { id: "vbyty" },
      { id: "u293t" },
    ],
  },
};
