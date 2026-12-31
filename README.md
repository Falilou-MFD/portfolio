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

Le contrôle vérifie la parité FR/EN, les liens locaux, les titres, les alternates `hreflang`, l’absence de fuites sensibles, la liste blanche des PDF publics, les captures et le nombre de pages générées (12 entrées, 37 pages HTML).

### Tests

```powershell
npm run test         # build + unitaires + intégration + fonctionnels (23 tests)
npm run test:preview # build temporaire avec noindex
npm run test:load    # 10 s de charge, 25 clients concurrents
npm run test:all     # tout
```

Les tests vérifient notamment les routes, la source bilingue, la génération complète, les pages CV/contact/projets, les galeries de captures, l’anonymisation et la disponibilité des PDF. Le test de charge sollicite le serveur local sur les routes principales avec des seuils d’erreur et de débit.

## Structure

| Chemin | Rôle |
|---|---|
| `content/site.mjs` | Source unique du contenu FR/EN (profils, textes d’interface, formation, compétences, 12 entrées) |
| `src/components.mjs` | Composants React rendus en HTML statique, dont galeries et démos |
| `src/routes.mjs` | Routes localisées et liens relatifs |
| `scripts/build.mjs` | Générateur statique → `dist/` |
| `scripts/serve.mjs` | Serveur local de prévisualisation |
| `scripts/check.mjs` | Contrôles FR/EN, liens, médias et contenu sensible |
| `tests/` | Tests unitaires, intégration, fonctionnels et de charge |
| `public/assets/styles.css` | Design system éditorial, galeries, lightbox, thèmes clair/sombre, impression |
| `public/assets/app.js` | Thème, filtres projets, galeries/lightbox, démos cliquables, formulaire `mailto`, impression du CV |
| `public/assets/projects/` | Captures de projets organisées par slug, avec légendes FR/EN |
| `notebooks/data-lab/` | Huit notebooks Google Colab d’adaptation des workflows Data Lab (clonage en lecture seule des dépôts sources) |
| `design/` | Références visuelles fournies par le propriétaire |
| `CV/` | PDF sources privés — **non publiés** |
| `public/assets/cv/` | PDF publics assainis, générés depuis les pages CV |
| `dist/` | Site généré (à publier) |

## Médias et démos

- Les projets Woyofal Xam Xam (14 captures), COVID-19 (14 captures), ECG (6 figures V2), Chatbot-Gouvernement (20 captures), Data Lab (10 captures), SangConnect (15 captures), Hifz (12 captures), Pass'Tranquille (14 captures) et TAM (15 captures) disposent d’une galerie de 120 captures avec légendes et textes alternatifs FR/EN, navigation par vignettes, flèches et lightbox accessible. Chaque galerie précise la provenance des captures et la nature des données affichées (exécution locale Docker Compose avec base PostgreSQL de démonstration, comptes synthétiques et grille tarifaire historique obsolète pour Woyofal Xam Xam ; démo Shiny publique avec données historiques arrêtées au 12/06/2022 ; figures V2 issues du jeu de test de 71 images uniques avec données source Khan, Hussain & Malik 2021 sous CC BY 4.0 ; backend de démonstration simulé sans clé API Gemini avec réponses construites à partir des 9 PDF du corpus et scores de pertinence simulés ; démonstration publique ClusterApp vérifiée en ligne et sorties graphiques des notebooks sources Data Lab ; démonstration synthétique ; corpus local sans persistance ; réseau non officiel avec fond OpenStreetMap).
- Le support de démo interactive est optionnel (`entry.demo` dans `content/site.mjs`) : une iframe n’est chargée qu’après clic, dans un cadre isolé, avec `sandbox` et note de données. Aucune URL d’iframe n’est configurée tant qu’une application publique autorisée n’est pas disponible ; le tableau de bord COVID-19 renvoie par lien externe vers son dépôt GitHub V2 et sa démo Shiny, le projet ECG renvoie vers sa branche GitHub V2 et son notebook Google Colab, Chatbot-Gouvernement renvoie uniquement vers son dépôt GitHub faute de démo en ligne, et Data Lab renvoie vers les dépôts GitHub sources, les notebooks Colab du portfolio et les espaces Hugging Face existants avec leur état de vérification.
- Les captures publiées proviennent de l’exécution locale des applications avec des jeux de démonstration, d’un backend de démonstration simulé pour Chatbot-Gouvernement, des figures de résultats V2 du dépôt ECG, de la démo publique ClusterApp et des sorties graphiques des notebooks sources pour Data Lab ou, pour le tableau de bord COVID-19, de la démo Shiny publique ; aucune capture ne doit exposer de données confidentielles. Les mentions de provenance et de données de démonstration sont obligatoires.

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
- Les PDF du dossier `CV/` contiennent des informations confidentielles et ne sont pas copiés dans `dist/`. Le CV public est la page HTML `/fr/cv/` ou `/en/cv/`. Les deux PDF téléchargeables sont des versions assainies générées depuis ces pages : `CV_Mouhamadou_Falilou_DIAGNE_FR.pdf` et `CV_Mouhamadou_Falilou_DIAGNE_EN.pdf`.
- SAR : immersion d’un mois, août 2025 ; aucun tableau de bord opérationnel revendiqué.
- Woyofal Xam Xam : logique conditionnelle, pas un modèle entraîné ; captures issues d’une exécution locale Docker Compose avec comptes synthétiques, base de démonstration et grille tarifaire historique obsolète ; non affilié à la SENELEC.
- SangConnect : première place au DIT Hackathon 2026 ; contribution à toutes les étapes, sans paternité exclusive du code.
- Hifz : MVP personnel en cours ; audio, synchronisation et modes de groupe non implémentés ; aucune version mobile publiée.
- Pass'Tranquille : projet de cours sur un réseau de démonstration non officiel, avec données générées ou illustratives ; aucune affiliation avec les JOJ Dakar 2026 ni les transporteurs.
- TAM : prototype en cours de développement, sans version publique déployée ; captures issues d’une base de démonstration synthétique.
- Data Lab : six dépôts GitHub sources, huit cartes (une par workflow) et huit notebooks Google Colab d’adaptation dans `notebooks/data-lab/`, et quatre espaces Hugging Face existants ; seuls les résultats de validation publiés dans les notebooks sources et l’exécution de référence de ClusterApp sont cités, avec limites explicites (validation sans jeu de test indépendant, fuites potentielles de prétraitement, absence de licence dans les dépôts, espaces existants non modifiés). ClusterApp fonctionnait lors de la vérification ; Student_Performance et Etat-voiture ont renvoyé une erreur à la soumission et selling-price-prediction était endormi sous quota CPU gratuit. Aucun nouveau Space n’a été publié et les travaux sur données de santé ne sont pas des dispositifs médicaux.
- ECG : démonstrateur académique de recherche (branche V2, notebook Colab) ; seuls les résultats vérifiés du test de 71 images uniques sont publiés (accuracy 57,7 %, macro-F1 0,540, macro-AUROC 0,862, limites et biais de sélection explicites) ; jeu de données source Khan, Hussain & Malik (2021), CC BY 4.0 ; ce n’est pas un dispositif médical.
- Chatbot-Gouvernement : projet personnel non affilié au Gouvernement du Sénégal ; aucune démo en ligne ni résultat chiffré d’évaluation du retrieval publié ; les 20 captures proviennent d’une exécution locale avec un backend de démonstration simulé sans clé API Gemini (réponses et sources construites à partir des 9 PDF du corpus, scores de pertinence simulés) et ne représentent pas des sorties réelles de Gemini. Corpus de 9 PDF / 95 pages, dépôt sans licence explicite à ce jour.
- Recherche : intérêts et orientations futures, sans publication revendiquée.
- Les libellés de contribution et de statut de Pass'Tranquille, TAM et Hifz, ainsi que les nouvelles fiches ECG (branche V2, année, contribution et six figures) et Chatbot-Gouvernement (statut, année, contribution, 20 captures et mention de démonstration simulée), restent soumis à la validation finale du propriétaire. La galerie Woyofal Xam Xam (14 captures locales de démonstration, note de provenance et légendes FR/EN) est également en attente de validation. Les cartes Data Lab, les liens vers les dépôts/notebooks Colab/espaces Hugging Face, la galerie de 10 captures et la formulation des résultats et limites sont soumis à validation du propriétaire (ADR-027).

Le détail des décisions et des points encore ouverts est dans `DECISIONS.md`, `PROJECT_STATUS.md` et `MISSING_INFORMATION.md`.
