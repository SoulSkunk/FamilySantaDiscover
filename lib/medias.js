const fichiers = JSON.parse(process.env.MEDIAS || "[]");

/** Adresse du fichier public/medias/<nom>.<ext>, ou null s'il n'est pas encore là. */
export function media(nom) {
  const f = fichiers.find((x) => x.replace(/\.[^.]+$/, "") === nom);
  return f ? `/medias/${encodeURIComponent(f)}` : null;
}
