# PROJECT CATALOG — Bilingual Content (FR / EN)

| Field | Value |
|---|---|
| Status | **Historical reference v0.4 — implemented content lives in `content/site.mjs`; final owner review pending** |
| Last updated | 2026-12-31 (Data Lab enrichment and Woyofal Xam Xam local demo gallery noted; historical entries unchanged) |
| Languages | French (canonical) + English equivalent |
| Rule | No metric, award, dataset or technology is published unless verified or explicitly marked TODO |

> The generated site reads from `content/site.mjs`. This catalog preserves the initial 8-entry content review/source trace and has **not** been rewritten for the later additions (Pass'Tranquille, TAM, updated Hifz scope, galleries, the 2026-12-30 ECG V2 entry moved out of Data Lab, the 2026-12-30 Chatbot-Gouvernement entry, the 2026-12-31 Woyofal Xam Xam local demo gallery, and the 2026-12-31 Data Lab enrichment with eight workflow cards (one per workflow), eight Colab notebooks, four existing Hugging Face Space status notes and 10 captures; see ADR-024/025/026/027 and `REPOSITORY_AUDIT.md` §13–16). Where details differ, `content/site.mjs` is what is actually rendered; see `PROJECT_STATUS.md`, `REPOSITORY_AUDIT.md` §12–16 and ADR-021/022/024/025/026/027.

## How to read this document

| Marker | Meaning |
|---|---|
| **Vérifié** / **Verified** | Observable in a public repository, Space, or public profile |
| **Déclaré** / **Owner-stated** | Provided by the owner in the task brief, not independently verifiable |
| **TODO** | Missing information — must be supplied or the sentence removed |
| **Ne pas publier** / **Do not publish** | Internal note; never rendered on the site |

Entries are ordered as requested by the owner. **Professional experiences (#5 and #6) are kept distinct from personal, academic and collective projects**: they use a dedicated record, a reverse-chronological order, and stricter confidentiality rules. Each entry contains:
1. a structured record (metadata, status, evidence),
2. French content,
3. English content,
4. TODOs and publication recommendation.

---

## Summary

| # | Slug | FR title | Nature / Status | Evidence | Readiness |
|---|---|---|---|---|---|
| 1 | `sangconnect` | SangConnect | Collective project — award + prototype | Public repo | **Blocked** — award + contribution scope |
| 2 | `covid-19-dashboard` | Tableau de bord COVID-19 | Academic — completed, not deployed | Owner-stated only | **Blocked** — no repo/media/details |
| 3 | `woyofal-xam-xam` | Woyofal Xam Xam | Academic prototype | Public repo | **Conditional** — README + screenshot + disclaimer |
| 4 | `hifz` | Hifz | Personal — in progress | Owner-stated only | **Blocked** — scope unknown |
| 5 | `professional-experience` | Expérience professionnelle — Données & Reporting (anonymisée) | Professional — confidential | Owner-stated only | **Conditional** — sanitized wording |
| 6 | `sar-business-intelligence` | Société Africaine de Raffinage (SAR) — Business Intelligence | Professional — 1-month immersion | Owner-stated only | **Conditional** — confirm dates, study, naming |
| 7 | `data-lab` | Data Lab | Personal/academic — ongoing experiments | 4 HF Spaces + repo | **Ready with edits** — no metrics |
| 8 | `research-interests` | Intérêts de recherche | Positioning — research focus | None (no publications) | **Ready with edits** |

---

# 1. SangConnect

## Record

| Field | Value |
|---|---|
| Slug | `sangconnect` |
| Status | `award` (evidence TODO), `prototype` |
| Year | 2026 |
| Context | Collective hackathon — DIT Hackathon 2026 |
| Role | Ideation, conceptualization, presentation |
| Personal code authorship | **Not claimed** — scope TODO |
| Repository | https://github.com/Falilou-MFD/SangConnect (public) |
| Demo | None public (README plans a Render deployment) |
| License | None in repository |
| Evidence level | Project: verified public repo · Award: owner-stated only |

### Verified project stack (repository scope — not necessarily personal authorship)

Java · Spring Boot · Vaadin Flow · PostgreSQL · Flyway · Spring Security (BCrypt) · Docker Compose · Mailhog (SMTP testing) · ZXing (QR codes) · PDFBox (PDF generation) · PWA

> The repository is explicitly described as a Java port of an earlier HTML prototype (`sangconnect.html`). The portfolio must not imply that the owner wrote this code unless the owner confirms it.

## Français

**Titre :** SangConnect
**Accroche :** Une plateforme qui relie banques du sang, donneurs et équipes de coordination, née d'un hackathon collectif.

**Résumé :**
SangConnect est un concept de plateforme dédié à la collecte de sang. Le projet a été porté par une équipe lors du DIT Hackathon 2026 et a reçu une distinction. **[TODO : rang exact du prix et organisateur — à supprimer si non confirmé.]**

**Contexte :**
Projet collectif du DIT Hackathon 2026. Le dépôt public documente une implémentation Java (Spring Boot + Vaadin) d'un premier prototype HTML.

**Problème :**
La collecte de sang dépend d'une coordination rapide entre les banques du sang et les donneurs. Les ruptures de stock et la mobilisation tardive des donneurs sont des difficultés connues du secteur. **[TODO : formulations et sources à valider ; ne pas citer de chiffres sans source.]**

**Contribution personnelle :**
J'ai contribué principalement à l'**idéation**, à la **conceptualisation** et à la **présentation** du projet :
- formulation du problème et du concept ;
- définition du parcours utilisateur et des rôles (public, donneur, banque, administrateur) ;
- structuration du récit et préparation du pitch ;
- présentation devant le jury.

Je ne revendique pas la paternité du code de l'application. **[TODO : préciser si j'ai participé à la conception technique, aux maquettes, aux tests ou à la rédaction.]**

**Approche :**
Le dépôt documente un concept fonctionnel articulé autour de quatre rôles, de la gestion des stocks par groupe sanguin et par banque, d'alertes de don et d'un tableau de bord national. Ces éléments décrivent le projet ; ils ne constituent pas une liste de mes réalisations techniques.

**Stack du projet (périmètre dépôt) :**
Java, Spring Boot, Vaadin Flow, PostgreSQL, Flyway, Spring Security, Docker Compose, ZXing, PDFBox.

**Résultats :**
- Distinction obtenue lors du hackathon. **[TODO : détails vérifiables.]**
- Aucune métrique d'usage ou de performance n'est documentée publiquement.

**Limites :**
Le dépôt décrit un prototype : envoi de SMS simulé, historique de collecte synthétique, certaines règles métier non bloquantes et pas de déploiement public vérifié. Ces limites sont assumées dans le README du projet.

**Statut :** Projet primé (détails à confirmer) — prototype avancé.

**Libellé de statut affiché :** `Projet primé` + `Prototype`

## English

**Title:** SangConnect
**Tagline:** A platform connecting blood banks, donors and coordination teams, born during a collective hackathon.

**Summary:**
SangConnect is a platform concept focused on blood collection. It was built by a team during the DIT Hackathon 2026 and received an award. **[TODO: exact award rank and organizer — remove if unconfirmed.]**

**Context:**
Collective project at the DIT Hackathon 2026. The public repository documents a Java implementation (Spring Boot + Vaadin) of an earlier HTML prototype.

**Problem:**
Blood collection depends on fast coordination between blood banks and donors. Stock shortages and late donor mobilization are well-known challenges in the sector. **[TODO: validate wording and sources; do not cite figures without a source.]**

**Personal contribution:**
I contributed primarily to **ideation**, **conceptualization** and **presentation**:
- framing the problem and the concept;
- defining the user journey and roles (public, donor, blood bank, administrator);
- structuring the narrative and preparing the pitch;
- presenting to the jury.

I do not claim authorship of the application code. **[TODO: clarify whether I contributed to technical design, mockups, testing or documentation.]**

**Approach:**
The repository documents a functional concept built around four roles, stock management by blood group and bank, donation alerts and a national dashboard. These elements describe the project; they are not a list of my technical achievements.

**Project stack (repository scope):**
Java, Spring Boot, Vaadin Flow, PostgreSQL, Flyway, Spring Security, Docker Compose, ZXing, PDFBox.

**Results:**
- Award received at the hackathon. **[TODO: verifiable details.]**
- No usage or performance metric is publicly documented.

**Limitations:**
The repository describes a prototype: simulated SMS sending, synthetic collection history, some non-blocking business rules, and no verified public deployment. These limitations are acknowledged in the project README.

**Status:** Award-winning project (details to confirm) — advanced prototype.

**Displayed status badge:** `Award` + `Prototype`

## TODOs

- [ ] Exact award rank, organizer and proof (year 2026 and DIT Hackathon confirmed by the owner).
- [ ] Team size and member roles (with consent before naming anyone).
- [ ] Exact personal contribution: concept only, mockups, technical design, code, tests, pitch?
- [ ] Whether the owner wants the public repository linked.
- [ ] One approved visual (no third-party logo).

---

# 2. COVID-19 Monitoring Dashboard

## Record

| Field | Value |
|---|---|
| Slug | `covid-19-dashboard` |
| Status | `completed`, `academic` |
| Year | TODO |
| Context | Academic project |
| Role | TODO (solo or team) |
| Repository | None found on the public GitHub profile |
| Demo | None — **not deployed in production** (owner-stated) |
| Media | None supplied |
| Evidence level | Owner-stated only |

### Verified stack

R · R Shiny — **owner-stated**, no public repository to confirm additional packages or data sources.

## Français

**Titre :** Tableau de bord de suivi de la COVID-19
**Accroche :** Un projet académique de visualisation et de suivi de données épidémiologiques avec R et R Shiny.

**Résumé :**
Tableau de bord interactif développé avec R et R Shiny dans un cadre académique, destiné au suivi d'indicateurs liés à la COVID-19. Le projet est terminé mais n'a jamais été déployé en production.

**Contexte :**
Projet académique terminé. Aucun dépôt public ni démonstration en ligne n'est disponible à ce jour.

**Problème :**
Rendre des données de suivi épidémiologique lisibles et explorables pour un utilisateur non technique. **[TODO : préciser le besoin exact, le public visé et le cadre du cours.]**

**Contribution personnelle :**
**[TODO : préciser le rôle exact — conception du tableau de bord, développement Shiny, préparation des données, analyse, rédaction. Ne pas publier tant que ce point n'est pas confirmé.]**

**Approche :**
Application R Shiny organisée autour d'indicateurs et de visualisations interactives. **[TODO : lister les indicateurs réellement implémentés, les sources de données et les fonctionnalités (filtres, cartes, séries temporelles, export).]**

**Stack vérifiée :**
R, R Shiny. **[TODO : autres packages (ggplot2, dplyr, leaflet, plotly…), source de données.]**

**Résultats :**
Aucun résultat chiffré n'est documenté. Ne pas afficher de métrique d'usage, de performance ou d'impact.

**Limites :**
- Projet non déployé en production (déclaré par le propriétaire).
- Source des données, période couverte et périmètre géographique à documenter.
- Aucune capture d'écran ou démonstration publique disponible.

**Statut :** Terminé — projet académique, non déployé.

**Libellé de statut affiché :** `Projet académique` + `Terminé`

## English

**Title:** COVID-19 Monitoring Dashboard
**Tagline:** An academic data visualization and monitoring project built with R and R Shiny.

**Summary:**
An interactive dashboard developed with R and R Shiny in an academic context, designed to monitor COVID-19-related indicators. The project is complete but was never deployed in production.

**Context:**
Completed academic project. No public repository or live demonstration is currently available.

**Problem:**
Make epidemiological monitoring data readable and explorable for a non-technical user. **[TODO: specify the exact need, target audience and course context.]**

**Personal contribution:**
**[TODO: specify the exact role — dashboard design, Shiny development, data preparation, analysis, writing. Do not publish until confirmed.]**

**Approach:**
An R Shiny application organized around indicators and interactive visualizations. **[TODO: list the indicators actually implemented, data sources and features (filters, maps, time series, export).]**

**Verified stack:**
R, R Shiny. **[TODO: other packages (ggplot2, dplyr, leaflet, plotly…), data source.]**

**Results:**
No quantitative result is documented. Do not display usage, performance or impact metrics.

**Limitations:**
- Not deployed in production (owner-stated).
- Data source, covered period and geographic scope must be documented.
- No screenshot or public demonstration available.

**Status:** Completed — academic project, not deployed.

**Displayed status badge:** `Academic` + `Completed`

## TODOs

- [ ] Confirm whether the project was individual or team-based, and the exact role.
- [ ] Data source, period, geographic scope.
- [ ] Implemented indicators and features.
- [ ] R packages used.
- [ ] 1–2 screenshots (with no sensitive data).
- [ ] Whether a cleaned repository can be published.
- [ ] Academic year and course name.

---

# 3. Woyofal Xam Xam

## Record

| Field | Value |
|---|---|
| Slug | `woyofal-xam-xam` |
| Status | `academic`, `prototype` |
| Year | 2025 (repository pushed 2025-12) |
| Context | L3 DevOps academic project |
| Role | Design and development (scope TODO) |
| Repository | https://github.com/Falilou-MFD/Projet_DevOPS_L3 (branch `travail-final`) |
| Demo | None public |
| Media | Logo only; no screenshot |
| Evidence level | Verified public repo |

### Verified stack

**Backend:** Python, Django 5.2, Django REST Framework, SimpleJWT (JWT), PostgreSQL (`psycopg2`), Gunicorn
**Frontend:** React 18, Material UI 5, Axios, React Router 6, Recharts, `jwt-decode`
**Infrastructure:** Docker, Docker Compose, Kubernetes manifests (Deployment, StatefulSet, Ingress, PVC), Nginx
**Data logic:** progressive tariff tranches, fixed fees, communal tax, VAT, kWh simulation, purchase history

> **Critical honesty point:** the "recommendation" module (`ml_service.py`) is explicitly documented in code as **fictitious IF/ELSE rules**, not a trained machine-learning model. It must not be presented as ML.

## Français

**Titre :** Woyofal Xam Xam
**Accroche :** Un prototype de simulation de recharge électrique prépayée fondé sur les grilles tarifaires de référence de la SENELEC.

**Résumé :**
Woyofal Xam Xam simule l'achat de crédit électrique prépayé : à partir d'un montant en FCFA, l'application estime les kWh obtenus en appliquant les frais fixes, la taxe communale, la TVA et les tranches tarifaires progressives. Le projet a été réalisé dans un cadre académique, avec une chaîne complète backend, frontend et déploiement conteneurisé.

**Contexte :**
Projet académique de niveau L3 orienté DevOps. Le dépôt public contient un backend Django, une interface React et des manifestes Kubernetes. Le projet n'est pas déployé publiquement.

**Problème :**
Un abonné prépayé veut comprendre ce qu'un montant donné permet réellement d'acheter, une fois les taxes et les tranches appliquées. L'objectif est de rendre ce calcul explicite et interactif.

**Contribution personnelle :**
Conception et développement du prototype. **[TODO : préciser le périmètre exact — backend, frontend, infrastructure, modélisation tarifaire — et si une partie a été réalisée en équipe.]**

**Approche :**
- Modélisation des tarifs : redevance fixe, taxe communale, TVA, tranches progressives.
- Service de simulation : déduction des frais, conversion du montant net en kWh, enregistrement de l'historique d'achat.
- Interface React : authentification, simulation, historique, recommandation.
- Industrialisation : Dockerfiles, Docker Compose, manifestes Kubernetes, configuration Nginx, Gunicorn.
- **Le module de « recommandation » est fondé sur des règles conditionnelles explicites, pas sur un modèle entraîné.** Cette nuance est essentielle et doit rester visible.

**Stack vérifiée :**
Django, Django REST Framework, SimpleJWT, PostgreSQL, React, Material UI, Axios, React Router, Recharts, Docker, Kubernetes, Nginx, Gunicorn.

**Résultats :**
Aucun résultat chiffré ni déploiement public. Ne pas afficher de métrique d'usage ou de précision.

**Limites :**
- Prototype pédagogique ; les grilles tarifaires doivent être vérifiées par rapport aux barèmes officiels en vigueur.
- Le module de recommandation est déterministe (règles), pas un modèle de Machine Learning.
- Projet non affilié à la SENELEC ni à la marque Woyofal ; mention obligatoire.
- Pas de démonstration en ligne.
- README racine absent ou vide ; la documentation se trouve dans le README du frontend.

**Statut :** Prototype académique.

**Libellé de statut affiché :** `Projet académique` + `Prototype`

**Mention obligatoire :** « Projet pédagogique indépendant, non affilié à la SENELEC. Les marques citées appartiennent à leurs propriétaires respectifs. »

## English

**Title:** Woyofal Xam Xam
**Tagline:** A prepaid electricity recharge simulation prototype based on reference SENELEC tariff grids.

**Summary:**
Woyofal Xam Xam simulates prepaid electricity purchases: given an amount in CFA francs, it estimates the resulting kWh by applying fixed fees, municipal tax, VAT and progressive tariff brackets. The project was built in an academic context, with a complete backend, frontend and containerized deployment setup.

**Context:**
Academic L3 project focused on DevOps. The public repository contains a Django backend, a React interface and Kubernetes manifests. The project is not publicly deployed.

**Problem:**
Prepaid customers want to understand what a given amount actually buys after taxes and tariff brackets. The goal is to make that calculation explicit and interactive.

**Personal contribution:**
Design and development of the prototype. **[TODO: specify the exact scope — backend, frontend, infrastructure, tariff modeling — and whether part of it was team-based.]**

**Approach:**
- Tariff modeling: fixed fee, municipal tax, VAT, progressive brackets.
- Simulation service: fee deduction, conversion of the net amount into kWh, purchase history.
- React interface: authentication, simulation, history, recommendation.
- Industrialization: Dockerfiles, Docker Compose, Kubernetes manifests, Nginx configuration, Gunicorn.
- **The "recommendation" module relies on explicit conditional rules, not a trained model.** This nuance is essential and must remain visible.

**Verified stack:**
Django, Django REST Framework, SimpleJWT, PostgreSQL, React, Material UI, Axios, React Router, Recharts, Docker, Kubernetes, Nginx, Gunicorn.

**Results:**
No quantitative result and no public deployment. Do not display usage or accuracy metrics.

**Limitations:**
- Educational prototype; tariff grids must be checked against the official rates in force.
- The recommendation module is deterministic (rules), not a Machine Learning model.
- Not affiliated with SENELEC or the Woyofal brand; disclaimer required.
- No live demonstration.
- Root README missing or empty; documentation lives in the frontend README.

**Status:** Academic prototype.

**Displayed status badge:** `Academic` + `Prototype`

**Required disclaimer:** "Independent educational project, not affiliated with SENELEC. Trademarks belong to their respective owners."

## TODOs

- [ ] Confirm the exact personal scope (solo vs team).
- [ ] Confirm the tariff source and whether the simulated brackets are current.
- [ ] Add a root README with purpose, architecture and setup.
- [ ] Add 1–2 approved screenshots.
- [ ] Confirm the project name to display (Woyofal Xam Xam vs. another name).
- [ ] Add the non-affiliation disclaimer.

---

# 4. Hifz

## Record

| Field | Value |
|---|---|
| Slug | `hifz` |
| Status | `in-progress` |
| Year | TODO (start date) |
| Context | Personal project |
| Role | Solo developer |
| Repository | None public |
| Demo | None |
| Media | None |
| Evidence level | Owner-stated only |

### Verified stack

Flutter — **owner-stated**. Dart is implied by Flutter but not confirmed; do not list additional packages.

> **Internal note — do not publish:** the name "Hifz" commonly refers to Quran memorization. This interpretation must be confirmed by the owner before any description is written.

## Français

**Titre :** Hifz
**Accroche :** Une application mobile personnelle développée avec Flutter, actuellement en cours de développement.

**Résumé :**
Hifz est une application mobile personnelle en cours de développement, réalisée avec Flutter. Le projet est encore à un stade précoce et ne dispose pas de version publique.

**Contexte :**
Projet personnel, en développement.

**Problème / objectif :**
**[TODO : décrire l'objectif fonctionnel de l'application. Ne pas publier d'interprétation du nom sans confirmation.]**

**Contribution personnelle :**
Conception et développement en solo. **[TODO : préciser les fonctionnalités déjà implémentées et l'état d'avancement.]**

**Approche :**
**[TODO : décrire l'architecture ou les choix techniques sans inventer — état de gestion, stockage local, notifications, etc.]**

**Stack vérifiée :**
Flutter. **[TODO : version de Flutter/Dart, packages, plateformes ciblées (Android/iOS).]**

**Résultats :**
Aucun résultat ni métrique. Le projet n'est pas publié.

**Limites :**
- Application non publiée.
- Périmètre fonctionnel non documenté publiquement.
- Aucune capture d'écran validée.

**Statut :** En cours de développement.

**Libellé de statut affiché :** `En cours`

## English

**Title:** Hifz
**Tagline:** A personal mobile application built with Flutter, currently in development.

**Summary:**
Hifz is a personal mobile application in development, built with Flutter. The project is still at an early stage and has no public release.

**Context:**
Personal project, in development.

**Problem / goal:**
**[TODO: describe the application's functional goal. Do not publish an interpretation of the name without confirmation.]**

**Personal contribution:**
Solo design and development. **[TODO: specify implemented features and current progress.]**

**Approach:**
**[TODO: describe architecture or technical choices without inventing — state management, local storage, notifications, etc.]**

**Verified stack:**
Flutter. **[TODO: Flutter/Dart version, packages, target platforms (Android/iOS).]**

**Results:**
No results or metrics. The project is not published.

**Limitations:**
- Unpublished application.
- Functional scope not publicly documented.
- No approved screenshot.

**Status:** In development.

**Displayed status badge:** `In progress`

## TODOs

- [ ] Confirm the functional purpose (and whether the name may be explained publicly).
- [ ] Start date and current progress.
- [ ] Flutter/Dart versions, packages, target platforms.
- [ ] Whether to show the project at all before a usable demo exists.
- [ ] 1–2 screenshots with mock data if published.

---

# 5. Professional Experience — Data & Reporting (anonymized)

## Record

| Field | Value |
|---|---|
| Slug | `professional-experience` |
| Status | `confidential` |
| Period | March – December 2026 (owner-stated) |
| Year | 2026 |
| Context | Professional |
| Domain | Data Processing, Reporting & Digital Solutions |
| Role | TODO (sanitized descriptive title) |
| Company / project names | **STRICTLY WITHHELD** — including the internal project name |
| Production deployment | **Not presented as deployed in production** |
| Repository / demo / media | **None — forbidden** |
| Evidence level | Owner-stated only |

### Confidentiality rules (hard constraints)

- No employer, client, department, product or internal project name (the internal project name must never appear).
- No internal screenshot, dashboard, schema, table name, KPI or dataset.
- No internal architecture (services, tools, vendors, environments).
- No metric, even anonymized, unless the owner explicitly approves a rounded, non-identifying figure.
- Technology names only if the owner confirms they are non-identifying in this context.
- A visible confidentiality notice is mandatory on the page.

### Candidate activities — NOT confirmed, do not publish

The owner listed these as *potential* activities to verify. Until each one is explicitly confirmed, it stays in `MISSING_INFORMATION.md` (PE-02/PE-03) and is **not** written into the content:

- exploiting and analysing relational databases;
- preparing and structuring data;
- building and automating tracking indicators;
- contributing to reporting activities;
- participating in the design of an internal operational-tracking solution.

## Français

**Titre :** Expérience professionnelle — Données & Reporting
**Accroche :** Contribution à une solution interne de données et de reporting, dans un cadre confidentiel.

**Résumé :**
De mars à décembre 2026, j'ai contribué, dans un cadre professionnel, à une solution interne de données et de reporting liée au traitement de données, au reporting et aux solutions numériques. Le contenu détaillé de cette mission reste confidentiel : aucun nom d'entreprise, de projet, d'outil interne, de donnée ou d'architecture ne peut être publié.

**Contexte :**
Expérience professionnelle de mars à décembre 2026, dans le domaine du traitement de données, du reporting et des solutions numériques. Les détails sont volontairement omis.

**Problème :**
**[TODO : décrire le besoin métier de manière suffisamment générique pour ne pas identifier l'organisation, par exemple « faciliter la consolidation et la diffusion de reportings internes » — à valider.]**

**Contribution personnelle :**
**[TODO : lister uniquement les responsabilités confirmées, formulées sans détail identifiant. Les activités candidates — exploitation de bases relationnelles, préparation des données, indicateurs de suivi, reporting, participation à la conception d'une solution interne — ne sont pas encore validées.]**

**Approche :**
**[TODO : décrire la démarche en termes génériques. Ne citer aucun outil interne, fournisseur, schéma ou volume de données avant validation.]**

**Stack :**
**[TODO : uniquement des technologies non identifiantes et confirmées par le propriétaire. Sinon, afficher « outils internes non divulgués ».]**

**Résultats :**
Aucun résultat chiffré. Les gains éventuels ne sont pas publiés pour des raisons de confidentialité.

**Limites :**
Par nature, cette entrée est volontairement incomplète. Elle présente le type de mission et les compétences mobilisées, sans exposer l'organisation. Elle n'est pas présentée comme un projet déployé en production.

**Statut :** Expérience professionnelle — confidentiel.

**Libellé de statut affiché :** `Confidentiel`

**Mention obligatoire :** « Pour des raisons de confidentialité, le nom de l'organisation, le projet, les outils internes, les données et l'architecture ne sont pas divulgués. »

## English

**Title:** Professional Experience — Data & Reporting
**Tagline:** Contributing to an internal data and reporting solution, under confidentiality constraints.

**Summary:**
From March to December 2026, I contributed, in a professional context, to an internal data and reporting solution covering data processing, reporting and digital solutions. The detailed content of this mission remains confidential: no company, project, internal tool, data or architecture name can be published.

**Context:**
Professional experience from March to December 2026, in data processing, reporting and digital solutions. Details are intentionally omitted.

**Problem:**
**[TODO: describe the business need generically enough not to identify the organization, e.g. "support the consolidation and distribution of internal reports" — to be validated.]**

**Personal contribution:**
**[TODO: list only confirmed responsibilities, phrased without identifying details. Candidate activities — relational database work, data preparation, tracking indicators, reporting, participation in the design of an internal solution — are not yet validated.]**

**Approach:**
**[TODO: describe the approach in generic terms. Do not name any internal tool, vendor, schema or data volume before validation.]**

**Stack:**
**[TODO: only non-identifying technologies confirmed by the owner. Otherwise display "internal tools not disclosed".]**

**Results:**
No quantitative result. Any gains are not published for confidentiality reasons.

**Limitations:**
By design, this entry is intentionally incomplete. It presents the type of mission and the skills involved without exposing the organization. It is not presented as a project deployed in production.

**Status:** Professional experience — confidential.

**Displayed status badge:** `Confidential`

**Required notice:** "For confidentiality reasons, the organization name, project, internal tools, data and architecture are not disclosed."

## TODOs

- [ ] Sanitized job title.
- [ ] Confirm the exact start/end months (March – December 2026 stated by the owner).
- [ ] Confirm which candidate activities are real: relational database work, data preparation, tracking indicators, reporting, participation in the design of an internal solution.
- [ ] 2–4 approved responsibility statements derived only from confirmed activities.
- [ ] Approved non-identifying technology list.
- [ ] Explicit owner sign-off that no sentence can identify the organization or the internal project.

---

# 6. Société Africaine de Raffinage (SAR) — Business Intelligence

## Record

| Field | Value |
|---|---|
| Slug | `sar-business-intelligence` |
| Status | `professional` |
| Year | 2025 |
| Period | August 2025 — 1 month |
| Context | Professional experience — first immersion |
| Organization | **Société Africaine de Raffinage (SAR)** — publishable per owner |
| Domain | Business Intelligence — Oil & Gas |
| Role | Business Intelligence immersion (descriptive; no formal job title confirmed) |
| Production BI solutions | **None claimed** |
| Repository / demo / media | **None public** |
| Evidence level | Owner-stated only |

> **Positioning rule:** this is a first professional immersion focused on discovery and a comparative study. It must not be presented as production BI delivery, operational dashboard deployment, or full mastery of Power BI / SAP Analytics Cloud.

## Français

**Titre :** Société Africaine de Raffinage (SAR) — Business Intelligence
**Accroche :** Une première immersion professionnelle dans la Business Intelligence, au contact de l'environnement Oil & Gas.

**Résumé :**
En août 2025, j'ai effectué une immersion professionnelle d'un mois à la Société Africaine de Raffinage (SAR), acteur du raffinage au Sénégal. Cette première expérience professionnelle m'a permis de découvrir l'environnement de la Business Intelligence, d'explorer Microsoft Power BI et SAP Analytics Cloud, et de réaliser une étude comparative entre les deux plateformes.

**Contexte :**
Expérience professionnelle d'un mois, en août 2025, dans le secteur Oil & Gas. Il s'agit de ma première immersion dans le monde professionnel et dans l'environnement de la Business Intelligence.

**Objectif :**
Découvrir les concepts, la terminologie et les usages de la BI en entreprise, explorer deux plateformes de Business Intelligence et structurer une comparaison entre elles.

**Contribution personnelle :**
- découverte de l'environnement professionnel de la Business Intelligence ;
- familiarisation avec les concepts, les terminologies et les usages de la BI en entreprise ;
- découverte et exploration de Microsoft Power BI et de SAP Analytics Cloud ;
- réalisation d'une étude comparative entre les deux plateformes ;
- découverte de l'environnement industriel Oil & Gas à travers la SAR.

Cette expérience était une immersion : je n'ai pas développé ni déployé de solution BI en production, et je ne revendique pas de tableaux de bord opérationnels livrés.

**Approche :**
L'étude comparative a été réalisée dans un cadre d'apprentissage. Les critères précis de comparaison et le format du livrable restent à documenter. **[TODO : préciser les critères et le livrable exact.]**

**Stack vérifiée :**
Microsoft Power BI, SAP Analytics Cloud, Business Intelligence, Data Visualization. *(Déclarés par le propriétaire ; aucun artefact public.)*

**Résultats :**
Une étude comparative a été réalisée ; son contenu n'est pas public. Aucune métrique d'adoption, de performance ou d'impact n'est revendiquée.

**Limites :**
- Première immersion d'un mois : découverte et analyse comparative, pas expertise avancée.
- Aucune solution BI en production ni tableau de bord opérationnel revendiqué.
- Maîtrise non exhaustive des deux plateformes.
- Aucun artefact public (capture, rapport) disponible.

**Statut :** Expérience professionnelle — immersion.

**Libellé de statut affiché :** `Expérience professionnelle`

## English

**Title:** Société Africaine de Raffinage (SAR) — Business Intelligence
**Tagline:** A first professional immersion in Business Intelligence, within an Oil & Gas environment.

**Summary:**
In August 2025, I completed a one-month professional immersion at Société Africaine de Raffinage (SAR), a refining company in Senegal. This first professional experience allowed me to discover the Business Intelligence environment, explore Microsoft Power BI and SAP Analytics Cloud, and carry out a comparative study between the two platforms.

**Context:**
One-month professional experience in August 2025, in the Oil & Gas sector. It was my first immersion in the professional world and in Business Intelligence.

**Objective:**
Discover BI concepts, terminology and practices in a company, explore two Business Intelligence platforms, and structure a comparison between them.

**Personal contribution:**
- discovering the professional Business Intelligence environment;
- becoming familiar with BI concepts, terminology and practices;
- discovering and exploring Microsoft Power BI and SAP Analytics Cloud;
- carrying out a comparative study between the two platforms;
- discovering the industrial Oil & Gas environment through SAR.

This was an immersion: I did not develop or deploy any production BI solution, and I do not claim delivered operational dashboards.

**Approach:**
The comparative study was carried out in a learning context. The exact comparison criteria and deliverable format still need to be documented. **[TODO: specify the criteria and the exact deliverable.]**

**Verified stack:**
Microsoft Power BI, SAP Analytics Cloud, Business Intelligence, Data Visualization. *(Owner-stated; no public artifact.)*

**Results:**
A comparative study was carried out; its content is not public. No adoption, performance or impact metric is claimed.

**Limitations:**
- One-month first immersion: discovery and comparative analysis, not advanced expertise.
- No production BI solution or operational dashboard claimed.
- Non-exhaustive mastery of both platforms.
- No public artifact (screenshot, report) available.

**Status:** Professional experience — immersion.

**Displayed status badge:** `Professional experience`

## TODOs

- [ ] Confirm exact dates within August 2025 (start/end, duration).
- [ ] Confirm whether a formal title (intern, observer, etc.) may be stated.
- [ ] Confirm the exact comparative criteria and the deliverable (document, presentation, internal note).
- [ ] Confirm whether any dashboard or prototype was produced — and do not claim it if not.
- [ ] Confirm publication of the organization name and the "major refining actor in Senegal" wording.
- [ ] Confirm whether any visual is approved (default: none).
- [ ] Confirm that "no production BI / no operational dashboard" is the correct framing.

---

# 7. Data Lab

## Record

| Field | Value |
|---|---|
| Slug | `data-lab` |
| Status | `prototype`, `academic` (varies by experiment) |
| Year | 2025–2026 |
| Context | Personal and academic experiments |
| Role | Design, training, serialization, interface, deployment |
| Public artifacts | 4 Hugging Face Spaces, 1 GitHub repository |
| Evidence level | Verified public artifacts |

### Verified experiments

| Experiment | Artifact | Task | Verified tools | Status |
|---|---|---|---|---|
| Used car price prediction | [HF Space](https://huggingface.co/spaces/Falilou-MFD/selling-price-prediction) | Regression | Gradio, scikit-learn (Random Forest), joblib, pandas, CSV batch | Sleeping (free CPU) |
| Vehicle new/used prediction | [HF Space](https://huggingface.co/spaces/Falilou-MFD/Etat-voiture) | Classification | Gradio, XGBoost, joblib, encoders, scaler | Sleeping (free CPU) |
| Student performance index | [HF Space](https://huggingface.co/spaces/Falilou-MFD/Student_Performance) | Regression | Gradio, XGBoost, joblib, CSV batch | Sleeping (free CPU) |
| Live Sellers clustering | [HF Space](https://huggingface.co/spaces/Falilou-MFD/ClusterApp) | Clustering + visualization | Gradio, scikit-learn (KMeans, PCA, silhouette), Plotly | Sleeping (free CPU) |
| ECG image classification | [GitHub repo](https://github.com/Falilou-MFD/projet_ecg) | 4-class image classification (academic) | Python, Jupyter, TensorFlow/Keras, EfficientNetB0, OpenCV | Academic, no model published |

> No evaluation metric is documented for any experiment. The ECG repository lists **expected** accuracy ranges, not measured results. Do not present them as achieved performance.

## Français

**Titre :** Data Lab — Expérimentations Data & Machine Learning
**Accroche :** Un espace d'expérimentation en analyse de données et apprentissage automatique, avec des démonstrations publiques.

**Résumé :**
Data Lab rassemble mes expérimentations en Python autour de la donnée : préparation, entraînement de modèles, sérialisation, création d'interfaces et publication de démonstrations. Quatre applications sont accessibles publiquement sur Hugging Face, aux côtés d'un projet académique de classification d'images ECG.

**Contexte :**
Travaux personnels et académiques menés entre 2025 et 2026. Les démonstrations sont hébergées sur l'offre gratuite de Hugging Face Spaces (processeur CPU, mise en veille automatique).

**Problème :**
Mettre en pratique la chaîne complète d'un projet de données : partir d'un jeu de données, construire un modèle, l'exposer dans une interface utilisable et permettre une prédiction unitaire ou par lot.

**Contribution personnelle :**
Conception et développement des expérimentations : préparation des données, entraînement des modèles, sérialisation, interfaces Gradio, publication sur Hugging Face. **[TODO : préciser l'origine des jeux de données et le caractère individuel ou guidé des travaux académiques.]**

**Approche :**
- **Prédiction du prix de vente d'un véhicule** : régression par forêt aléatoire, encodage des variables catégorielles, normalisation, interface simple et prédiction par fichier CSV.
- **État d'un véhicule (neuf / occasion)** : classification avec XGBoost, encodage de la marque, de la boîte de vitesses et du quartier.
- **Indice de performance d'un élève** : régression avec XGBoost à partir de cinq variables (heures d'étude, scores précédents, activités extrascolaires, sommeil, sujets d'entraînement).
- **Segmentation de vendeurs en ligne** : clustering KMeans, réduction de dimension PCA, score de silhouette et visualisation interactive.
- **Classification d'images ECG** : projet académique de vision par ordinateur avec apprentissage par transfert (EfficientNetB0), sans modèle ni résultat de performance publié.

**Stack vérifiée :**
Python, pandas, scikit-learn, XGBoost, joblib, Gradio, Plotly, NumPy. Pour l'ECG : TensorFlow/Keras, EfficientNetB0, OpenCV, Jupyter Notebook.

**Résultats :**
Aucune métrique n'est documentée publiquement. Les démonstrations sont fonctionnelles mais ne doivent pas être présentées comme validées scientifiquement.

**Limites :**
- Pas de rapport d'évaluation (RMSE, accuracy, matrice de confusion) publié.
- Provenance et qualité des jeux de données à documenter.
- Hugging Face Spaces en offre gratuite : mise en veille et démarrage à froid.
- Aucun modèle ni jeu de données publié sur Hugging Face à ce jour.
- Le projet ECG est un exercice académique, pas un dispositif médical.

**Statut :** Expérimentations en cours / prototypes.

**Libellé de statut affiché :** `Prototype` + `Projet académique`

## English

**Title:** Data Lab — Data & Machine Learning Experiments
**Tagline:** A playground for data analysis and machine learning experiments, with public demonstrations.

**Summary:**
Data Lab gathers my Python experiments around data: preparation, model training, serialization, interface building and public demos. Four applications are publicly available on Hugging Face, alongside an academic ECG image classification project.

**Context:**
Personal and academic work carried out between 2025 and 2026. Demos are hosted on the free Hugging Face Spaces tier (CPU, automatic sleep).

**Problem:**
Practice the full data project chain: start from a dataset, build a model, expose it through a usable interface, and support single or batch predictions.

**Personal contribution:**
Design and development of the experiments: data preparation, model training, serialization, Gradio interfaces and Hugging Face publication. **[TODO: clarify dataset provenance and whether the academic work was individual or guided.]**

**Approach:**
- **Car selling price prediction**: random forest regression, categorical encoding, scaling, single-input interface and CSV batch prediction.
- **Vehicle condition (new/used)**: XGBoost classification using brand, gearbox and neighborhood features.
- **Student performance index**: XGBoost regression from five features (hours studied, previous scores, extracurricular activities, sleep hours, sample papers practiced).
- **Online seller segmentation**: KMeans clustering, PCA dimensionality reduction, silhouette score and interactive visualization.
- **ECG image classification**: academic computer vision project using transfer learning (EfficientNetB0), with no published model or performance result.

**Verified stack:**
Python, pandas, scikit-learn, XGBoost, joblib, Gradio, Plotly, NumPy. For ECG: TensorFlow/Keras, EfficientNetB0, OpenCV, Jupyter Notebook.

**Results:**
No metric is publicly documented. The demos are functional but must not be presented as scientifically validated.

**Limitations:**
- No published evaluation report (RMSE, accuracy, confusion matrix).
- Dataset provenance and quality to be documented.
- Free Hugging Face Spaces: sleep mode and cold starts.
- No model or dataset published on Hugging Face to date.
- The ECG project is an academic exercise, not a medical device.

**Status:** Ongoing experiments / prototypes.

**Displayed status badge:** `Prototype` + `Academic`

## TODOs

- [ ] Dataset provenance and license for each experiment.
- [ ] Whether the work was individual, guided or team-based.
- [ ] Add evaluation results only if a reproducible report exists.
- [ ] Decide whether to add Space links on the portfolio (they may cold-start).
- [ ] Decide whether `projet_ecg` becomes its own project entry.
- [ ] Confirm whether `scraper` and `my_data_app` belong here (currently excluded).

---

# 8. Research Interests

## Record

| Field | Value |
|---|---|
| Slug | `research-interests` |
| Status | `research` |
| Year | Current |
| Context | Positioning / academic orientation |
| Role | Interest area, not a deliverable |
| Publications | **None found** |
| Evidence level | Owner-stated |

### Verified tools (from academic work, not research outputs)

R · R Shiny · Python · scikit-learn · TensorFlow/Keras (academic ECG project)

## Français

**Titre :** Intérêts de recherche — Santé computationnelle, santé publique, épidémiologie, IA en santé et science des données de santé
**Accroche :** Explorer la donnée de santé pour éclairer la décision publique.

**Résumé :**
Je m'intéresse à la santé computationnelle, à la santé publique, à l'épidémiologie, à l'intelligence artificielle appliquée à la santé et à la science des données de santé. Ces centres d'intérêt et orientations futures guident ma formation et mes projets, sans constituer à ce jour un programme de recherche publié.

**Contexte :**
Centres d'intérêt et orientations futures, à la croisée du professionnel et de l'académique. Aucune publication, thèse ou affiliation de recherche n'est revendiquée.

**Problème / questionnement :**
Comment rendre les données de santé plus lisibles et plus exploitables pour la surveillance, la prévention et la décision publique ? **[TODO : préciser les questionnements prioritaires — surveillance épidémiologique, accès aux soins, qualité des données, équité.]**

**Contribution personnelle :**
Il s'agit de centres d'intérêt et d'orientations futures, pas d'une contribution scientifique revendiquée. Les projets COVID-19 et ECG illustrent cet intérêt dans un cadre académique.

**Approche :**
- Analyse et visualisation de données de santé.
- Indicateurs de surveillance et de santé publique.
- Intelligence artificielle et Machine Learning appliqués à la santé, avec une attention particulière aux limites et à l'interprétabilité.
- Science des données de santé : structuration, qualité et exploitation des données.
- **[TODO : cours suivis, lectures, projets futurs, éventuel mémoire.]**

**Stack :**
R, R Shiny, Python, scikit-learn, TensorFlow/Keras. **[TODO : méthodes statistiques et épidémiologiques à préciser.]**

**Résultats :**
Aucun résultat de recherche, aucune publication. Ne pas afficher de métriques.

**Limites :**
- Pas encore de production scientifique.
- Intérêts à distinguer clairement de l'expertise établie.

**Statut :** Axe de recherche.

**Libellé de statut affiché :** `Recherche`

## English

**Title:** Research Interests — Computational Health, Public Health, Epidemiology, AI in Healthcare and Health Data Science
**Tagline:** Exploring health data to inform public decision-making.

**Summary:**
I am interested in computational health, public health, epidemiology, artificial intelligence applied to healthcare and health data science. These interests and future directions guide my training and projects, but do not yet constitute a published research program.

**Context:**
Areas of interest and future directions, at the intersection of professional and academic work. No publication, thesis or research affiliation is claimed.

**Problem / question:**
How can health data be made more readable and actionable for surveillance, prevention and public decision-making? **[TODO: specify priority questions — epidemiological surveillance, access to care, data quality, equity.]**

**Personal contribution:**
These are areas of interest and future directions, not a claimed scientific contribution. The COVID-19 and ECG projects illustrate this interest in an academic context.

**Approach:**
- Health data analysis and visualization.
- Public health and surveillance indicators.
- Artificial intelligence and machine learning applied to health, with attention to limitations and interpretability.
- Health data science: structuring, quality and use of health data.
- **[TODO: courses taken, readings, future projects, potential thesis.]**

**Stack:**
R, R Shiny, Python, scikit-learn, TensorFlow/Keras. **[TODO: statistical and epidemiological methods to specify.]**

**Results:**
No research result, no publication. Do not display metrics.

**Limitations:**
- No scientific output yet.
- Interests must be clearly distinguished from established expertise.

**Status:** Research focus.

**Displayed status badge:** `Research`

## TODOs

- [ ] Confirm whether to include this as a full page or a home-page section.
- [ ] Courses, readings, academic projects supporting this interest.
- [ ] Any intended thesis, internship or research collaboration.
- [ ] Whether to mention specific public health topics (e.g. surveillance, access, equity).
- [ ] Confirm priority among the five areas (computational health, public health, epidemiology, AI in healthcare, health data science).

---

# Appendix A — Additional portfolio candidates (not in the validated entries)

These projects were found during the audit and are **not** part of the owner's list. They are proposals only.

| Project | Repository | Why consider | Blockers |
|---|---|---|---|
| Pass'Tranquille — Dakar JOJ 2026 | `PassTranquille_Dakar_JOJ2026` | Strong README, real architecture diagram, multimodal routing, Dijkstra/Yen, PostGIS, ML, preview image | No description, no license, data provenance unclear, hackathon context unknown |
| ECG classification | `projet_ecg` | Health + ML + computer vision, well-structured README | Expected metrics only, no dataset/model, academic exercise |
| Absence & lateness management | `ges_abs_ret` | Flask + Docker + Jenkins, complete CRUD | Placeholder authors, venv and database committed, no screenshot |
| Santé+360 (frontend) | `Sante_Front` | Health UI prototype, multi-page | Frontend only, no backend, corrupted README |

## Appendix B — Projects explicitly not recommended

| Repository | Reason |
|---|---|
| `projet_ML` | Stub files only ("Hello from tache4.py"), no actual ML |
| `my_data_app`, `scraper` | Small exercises / minimal README; `my_data_app` is explicitly a class assignment |
| `Front_RH`, `Back`, `projet_fin` | Academic group prototypes with no documentation; `projet_fin` contains a hardcoded secret; duplicated student-platform code |
| `twitter_bot` | `.env` committed — potential secret exposure |
| `portfolio`, `Portfolio-html` | Previous/trivial portfolios, personal CV file |
| `TP5-CI-CD`, `TP6-CI-CD`, `ruby_etp4a*`, `calculatrice`, `facture`, `gestionnaire_contact`, `groupe8`, `googletp4a`, `git-thp`, `Projet1/2/3`, `Projettesteste`, `Falilou` | Course exercises, empty repositories, or unrelated |
