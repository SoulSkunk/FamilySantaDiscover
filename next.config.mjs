import { existsSync, readdirSync } from "node:fs";

// Les fichiers posés dans public/medias sont détectés tout seuls au build.
const medias = existsSync("public/medias") ? readdirSync("public/medias") : [];

// Site 100 % statique : aucun serveur, juste des fichiers.
const nextConfig = {
  output: "export",
  env: { MEDIAS: JSON.stringify(medias) },
};
export default nextConfig;
