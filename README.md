# Family Santa Discover

Cadeaux de Noël teasés par QR codes. Next.js, site statique, aucun back.

## 1. Mettre en ligne (à faire AVANT d'imprimer)
1. Pousser ce dossier sur GitHub.
2. Sur vercel.com : **Add New > Project**, choisir le repo, **Deploy** (aucun réglage).
3. Copier le domaine de **production** (Settings > Domains), pas l'adresse d'un déploiement particulier.
4. L'ouvrir sur un téléphone sans être connecté à Vercel pour vérifier.

## 2. Générer les QR codes
    npm install
    npm run qr -- https://ton-site.vercel.app

Résultat dans `qr/` : `planche-A4.pdf` et un SVG par cadeau.

## 3. Imprimer
Format A4, **taille réelle / 100 %** (pas « ajuster à la page »).
Scanner un QR par personne avant de découper et coller.

## Où modifier quoi
| Quoi | Fichier |
|---|---|
| Cadeaux et messages | `data/cadeaux.js` |
| Accueil | `app/page.js` + `app/accueil.module.css` |
| Page d'une personne | `app/<prénom>/page.js` + `<prénom>.module.css` |
| Logique commune `?g=id` | `components/Espace.js` |

Ne change ni les `id`, ni les noms des dossiers, ni le domaine après impression.
