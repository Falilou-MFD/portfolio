# Portfolio — Mouhamadou Falilou DIAGNE

Site statique **bilingue FR/EN** en React SSR, généré à partir d’une source de contenu unique. Le rendu final est du HTML statique : aucun routeur client ni framework CSS n’est nécessaire.

## Démarrage

```powershell
npm install
npm run build
npm run serve
```

Ouvrir ensuite <http://localhost:8080>. Le dossier publié est `dist/`.

## Vérifications

```powershell
npm run check
```

Le contrôle vérifie la parité FR/EN, les liens locaux, les titres, les alternates `hreflang`, l’absence de fuites sensibles et le nombre de pages générées.

## Structure

| Chemin | Rôle |
|---|---|
| `content/site.mjs` | Source unique du contenu FR/EN (profils, textes d’interface, formation, compétences, 8 entrées) |
| `src/components.mjs` | Composants React rendus en HTML statique |
| `src/routes.mjs` | Routes localisées et liens relatifs |
| `scripts/build.mjs` | Générateur statique → `dist/` |
| `scripts/serve.mjs` | Serveur local de prévisualisation |
| `scripts/check.mjs` | Contrôles FR/EN, liens et contenu sensible |
| `public/assets/styles.css` | Design system éditorial, thèmes clair/sombre, impression |
| `public/assets/app.js` | Thème, filtres projets, formulaire `mailto`, impression du CV |
| `design/` | Références visuelles fournies par le propriétaire |
| `CV/` | PDF sources privés — **non publiés** |
| `dist/` | Site généré (à publier) |

## Routes générées

- `/fr/` et `/en/` — accueil
- `/fr/about/`, `/fr/projects/`, `/fr/experience/`, `/fr/research/`, `/fr/contact/` et équivalents EN
- `/fr/cv/` et `/en/cv/` — CV en ligne imprimable, volontairement anonymisé
- Une fiche par projet et par expérience
- `index.html` racine : redirection selon la langue du navigateur, avec liens FR/EN

## Règles éditoriales

- Aucune métrique ou résultat non vérifié.
- Contribution personnelle explicite ; les blocs non confirmés sont omis, pas inventés.
- Entrée professionnelle Mar–Déc 2026 strictement anonymisée : aucun nom d’organisation, client, projet, donnée ou identifiant.
- Les PDF du dossier `CV/` contiennent des informations confidentielles et ne sont pas copiés dans `dist/`. Le CV public est la page HTML `/fr/cv/` ou `/en/cv/`, imprimable en PDF.
- SAR : immersion d’un mois, août 2025 ; aucun tableau de bord opérationnel revendiqué.
- Woyofal Xam Xam : logique conditionnelle, pas un modèle entraîné ; non affilié à la SENELEC.
- SangConnect : première place au DIT Hackathon 2026 ; contribution à toutes les étapes, sans paternité exclusive du code.
- Hifz : application personnelle en cours, non publiée.
- Data Lab : démonstrations Hugging Face, sans métrique publiée.
- Recherche : intérêts et orientations futures, sans publication revendiquée.

Le détail des décisions et des points encore ouverts est dans `DECISIONS.md`, `PROJECT_STATUS.md` et `MISSING_INFORMATION.md`.
