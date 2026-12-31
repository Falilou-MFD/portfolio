# TRANSLATION STATUS — FR / EN

| Field | Value |
|---|---|
| Status | **Implemented v0.7 — FR and EN built and parity-checked; neither language is formally approved** |
| Last updated | 2026-12-30 |
| Source language | French |
| Target language | English (adapted, not literal) |
| Approval rule | A language is "approved" only after explicit owner review |

---

## 1. Translation status by project

| Project | FR status | EN status | Parity | Blocking issue |
|---|---|---|---|---|
| SangConnect | Ready for review | Ready for review | Aligned | Final wording of team contribution |
| COVID-19 Dashboard | Ready for review | Ready for review | Aligned | Individual L1 scope final wording |
| Woyofal Xam Xam | Ready for review | Ready for review | Aligned | Retained non-affiliation disclaimer |
| Hifz | Ready for review | Ready for review | Aligned | Updated MVP scope/media wording pending owner sign-off (ADR-022) |
| Pass'Tranquille | Draft | Draft | Aligned | Contribution/status wording and 14 local demo captures pending owner sign-off |
| TAM — Touba Assistance Médicale | Draft | Draft | Aligned | Public naming/association scope, role/contribution and 15 synthetic demo captures pending owner sign-off |
| ECG image classification | Ready for review | Ready for review | Aligned | V2 copy, 6 result figures, year (omitted), contribution wording and GitHub V2/Colab links pending owner sign-off (ADR-024) |
| Chatbot-Gouvernement | Ready for review | Ready for review | Aligned | Status/year, contribution wording, GitHub-only link, 20 simulated-demo captures and no-Gemini-key/no-affiliation disclosure pending owner sign-off (ADR-025) |
| Professional Experience (anonymized) | Ready for review | Ready for review | Aligned | Final sign-off on generic tool list |
| SAR — Business Intelligence | Ready for review | Ready for review | Aligned | One-month discovery scope only |
| Data Lab | Ready for review | Ready for review | Aligned | Eight workflow cards (one per workflow), eight Colab notebooks, GitHub/Space status notes, verified source results/limits and 10 captures pending owner sign-off (ADR-027); no repository licence claim |
| Research Interests | Ready for review | Ready for review | Aligned | Construction notice retained |

Status definitions:

| Status | Meaning |
|---|---|
| Empty | No content |
| Skeleton | Structure and generic sentences only; TODOs remain |
| Draft complete | All sections written; pending factual validation |
| In review | Owner review in progress |
| Approved | Validated and frozen |
| Needs update | Facts changed after approval |

---

## 2. Translation status by page

| Page | FR | EN | Notes |
|---|---|---|---|
| Home — hero | Built | Built | Positioning and facts panel |
| Home — Projets & réalisations / Projects & Work | Built | Built | Three featured projects; section label aligned across FR/EN |
| Projects index — intro | Built | Built | Filters and empty state |
| Experience | Built | Built | Two entries, reverse chronological |
| About | Built | Built | Education, skills, languages, profiles |
| Research | Built | Built | No publications claimed |
| Contact | Built | Built | Direct email + `mailto:` form |
| CV | Built | Built | Sanitized online CV, printable |
| Project galleries | Built | Built | 9 galleries (120 captures) with localized alt/captions/provenance notes and UI labels |
| Optional demo UI strings | Built | Built | Localized labels/checks; no demo URL configured |
| Navigation / footer | Built | Built | Same key set in both dictionaries |
| Meta titles / descriptions | Built | Built | Per-route localized metadata |
| 404 / errors | Not implemented | Not implemented | Optional; server fallback only |

---

## 3. Known translation risks

| Risk | Example | Mitigation |
|---|---|---|
| Literal translation of academic terms | "Projet de fin d'études" → "end-of-studies project" | Use "final-year project" or "capstone project" |
| Status labels drifting | `En cours` vs `In progress` | Fixed label dictionary (see §4) |
| False friends | "Formation" ≠ "formation" | Use "training" / "education" |
| Overstatement in EN | "prototype" translated as "platform" | Keep the status noun identical in both languages |
| French administrative names | "L3", "Master" | Keep the French label and add an explanation if needed |
| Currency | "FCFA" | Keep "FCFA" (or "XOF" with explanation) |
| Brand names | SENELEC, Woyofal | Never translate; add non-affiliation disclaimer |
| Project names | SangConnect, Hifz, Data Lab, Pass'Tranquille, TAM, Chatbot-Gouvernement | Never translate the product name; use the localized descriptive subtitle |
| Confidentiality wording | "outils internes non divulgués" | Keep the same legal caution in EN |

---

## 4. Terminology glossary (FR ↔ EN)

### Status labels

| FR | EN |
|---|---|
| Projet primé | Award-winning project |
| Terminé | Completed |
| En cours | In progress |
| Prototype | Prototype |
| Projet académique | Academic project |
| Expérience professionnelle | Professional experience |
| Immersion | Immersion |
| Confidentiel | Confidential |
| Recherche | Research |
| Expérimentations | Experiments |

### Project vocabulary

| FR | EN | Note |
|---|---|---|
| Tableau de bord | Dashboard | — |
| Don du sang | Blood donation | — |
| Banque du sang | Blood bank | — |
| Groupe sanguin | Blood group | — |
| Alerte de don | Donation alert | — |
| Recharge prépayée | Prepaid recharge | — |
| Grille tarifaire | Tariff grid / tariff schedule | Prefer "tariff schedule" in EN |
| Tranche tarifaire | Tariff bracket | — |
| Frais fixes | Fixed fees | — |
| Taxe communale | Municipal tax | — |
| TVA | VAT | — |
| Consommation | Consumption / usage | Context-dependent |
| Compteur | Meter | Electricity context |
| Collecte de données | Data collection | — |
| Prétraitement | Preprocessing | — |
| Apprentissage par transfert | Transfer learning | — |
| Classification d'images | Image classification | — |
| Apprentissage non supervisé | Unsupervised learning | — |
| Segmentation / clustering | Clustering | Keep "clustering" in EN |
| Jeu de données | Dataset | — |
| Modèle entraîné | Trained model | — |
| Sérialisation | Serialization | — |
| Démonstration | Demo / demonstration | "Demo" for UI, "demonstration" in prose |
| Maquette | Mockup | — |
| Cahier des charges | Specifications | — |
| Stage | Internship | — |
| Projet de fin d'études | Final-year project / capstone project | Choose one and keep it |
| Mémoire | Thesis / dissertation | Context-dependent |
| Santé publique | Public health | — |
| Épidémiologie | Epidemiology | — |
| Santé computationnelle | Computational health | — |
| IA en santé / Intelligence artificielle en santé | AI in healthcare | Keep "AI" in EN |
| Science des données de santé | Health data science | — |
| Surveillance épidémiologique | Epidemiological surveillance | — |
| Indicateur | Indicator | — |
| Équipe | Team | — |
| Contribution personnelle | Personal contribution | Mandatory heading |
| Limites | Limitations | — |
| Confidentialité | Confidentiality | — |
| Expérience professionnelle | Professional experience | Section label |
| Business Intelligence | Business Intelligence | Keep "BI" after first mention |
| Étude comparative | Comparative study | — |
| Environnement professionnel | Professional environment | — |
| Secteur Oil & Gas | Oil & Gas sector | Keep "Oil & Gas" |
| Raffinage | Refining | — |
| Société Africaine de Raffinage | Société Africaine de Raffinage | Never translate; acronym SAR |
| Traitement des données | Data processing | — |
| Solutions numériques | Digital solutions | — |
| Indicateur de suivi | Tracking indicator | — |
| Outils internes non divulgués | Internal tools not disclosed | Confidentiality wording |
| Non affilié à | Not affiliated with | Legal wording |
| Réseau de démonstration non officiel | Unofficial demonstration network | Pass'Tranquille disclaimer |
| Données générées ou illustratives | Generated or illustrative data | Pass'Tranquille data provenance |
| Séance guidée | Guided session | Hifz feature |
| Journal d'audit | Audit log | TAM feature |
| Préinscription | Pre-registration | TAM feature |
| Riwāya (Hafs/Warsh) | Riwaya (Hafs/Warsh) | Hifz feature; diacritics may be simplified consistently |
| Projets & réalisations | Projects & Work | Section title (home, projects index kicker, CV) |
| Démo Shiny | Shiny demo | COVID-19 dashboard external demo link |
| Notebook Colab | Colab notebook | ECG external notebook link |
| Démonstrateur de recherche | Research demonstrator | ECG project framing; not a medical device |
| Capture d'écran | Screenshot | Gallery UI |
| Données de démonstration synthétiques | Synthetic demo data | Gallery provenance note |
| Backend de démonstration simulé | Simulated demo backend | Chatbot-Gouvernement gallery provenance note |
| Scores de pertinence simulés | Simulated relevance scores | Chatbot-Gouvernement gallery provenance note |
| Sans affiliation avec le Gouvernement du Sénégal | Not affiliated with the Government of Senegal | Chatbot-Gouvernement notice |

### UI strings (proposal)

| Key | FR | EN |
|---|---|---|
| `nav.home` | Accueil | Home |
| `nav.projects` | Projets | Projects |
| `nav.about` | À propos | About |
| `nav.research` | Recherche | Research |
| `nav.contact` | Contact | Contact |
| `cta.viewProjects` | Voir les projets | View projects |
| `cta.contact` | Me contacter | Get in touch |
| `cta.viewProject` | Voir le projet | View project |
| `project.contribution` | Ma contribution | My contribution |
| `project.stack` | Technologies | Technologies |
| `project.results` | Résultats | Results |
| `project.limitations` | Limites | Limitations |
| `project.links` | Liens | Links |
| `project.status` | Statut | Status |
| `project.context` | Contexte | Context |
| `confidential.notice` | Détails non divulgués pour raisons de confidentialité | Details withheld for confidentiality |
| `lang.switch` | English | Français |

---

## 5. Translation workflow

```
FR draft (owner + agent)
   ↓
Fact check against PROJECT_CATALOG / REPOSITORY_AUDIT
   ↓
EN adaptation (same meaning, natural English)
   ↓
Parity check (sections, statuses, numbers, names)
   ↓
Owner review of both languages
   ↓
Approved → frozen
```

### Parity checklist

- [ ] Same number of sections in FR and EN.
- [ ] Same status badges.
- [ ] Same links.
- [ ] Same contribution level (no stronger claim in EN).
- [ ] Project names unchanged.
- [ ] No metric added in one language only.
- [ ] TODOs present in both languages (or removed from both).
- [ ] Confidentiality notice in both languages.
- [ ] Both professional entries keep the same level of anonymity in FR and EN (SAR naming, 2026 withholding).
- [ ] No experience claim stronger in EN than in FR (immersion ≠ expertise; contribution ≠ production delivery).
- [ ] Disclaimers (SENELEC, medical) in both languages.

---

## 6. Translation decisions and remaining review points

Implemented:

1. **Source language:** French-first; English adapted.
2. **English variety:** American spelling (`organization`, `anonymized`) for consistency.
3. **CV:** both FR and EN online pages.
4. **Research page:** separate `/research/` page.
5. **Professional titles:** “Stagiaire — Données & Reporting” / “Data & Reporting Intern”; SAR described as a one-month immersion.
6. **Section naming:** “Projets sélectionnés” replaced by “Projets & réalisations” / “Projects & Work” in section titles and CV; external link labels support FR/EN variants (e.g. “Démo Shiny” / “Shiny demo”, “Notebook Colab” / “Colab notebook”).
7. **ECG V2 metrics parity:** FR uses decimal commas and EN decimal points; both carry the same 57.7% accuracy, 55.2% balanced accuracy, 0.540 macro-F1, 0.862 macro-AUROC, 71 test images, baseline 67.6% and abstention 0.60 (23/71, 87.0%), with no stronger claim in EN.
8. **Chatbot-Gouvernement parity and provenance:** both languages state 9 PDFs / 95 pages, the verified stack, 14 reference + 3 out-of-domain questions, the absence of online demo/numerical evaluation results/licence, and the simulated-demo provenance (local backend, no Gemini API key, answers/sources from corpus PDFs, simulated relevance scores) in the notice, gallery note, limitations and all 20 captions.
9. **Woyofal Xam Xam gallery parity and provenance:** both languages describe the local Docker Compose run, demo PostgreSQL database, synthetic accounts, historical obsolete tariff grid, demo amounts/purchases/recommendations and non-affiliation with SENELEC; all 14 alt texts and captions are localized and use consistent numerical results (50,000 FCFA → 354.62 kWh; 17,032 FCFA → 150 kWh; 10,000 FCFA commercial → 34.11 kWh; 30,000 FCFA industrial → 138.02 kWh; history total 72,032 FCFA / 542.57 kWh).
10. **Data Lab parity and provenance (ADR-027):** both languages provide the same eight workflow cards (one per workflow), localised task/method/result/note fields, GitHub/Colab/Hugging Face Space links with per-Space verification notes, explicit limitations (validation-only results, potential preprocessing leakage, no repository licence, health data not a medical device, ClusterApp working, Student_Performance and Etat-voiture errors, selling-price-prediction sleeping/quota) and 10 captions distinguishing the ClusterApp live demo from source-notebook graphical outputs; FR decimal commas and EN decimal points are equivalent.

Remaining owner review:

1. Final FR/EN wording of the anonymized 2026 experience.
2. Final wording of the SangConnect team contribution.
3. Pass'Tranquille/TAM contribution and status wording, plus updated Hifz MVP copy.
4. ECG V2 FR/EN wording, year, contribution statement, six result figures and GitHub V2/Colab links.
5. Chatbot-Gouvernement FR/EN wording, status/year, contribution statement, GitHub-only link, 20 simulated-demo captures and no-Gemini-key/no-affiliation disclosure.
6. Gallery captions/provenance notes (9 galleries / 120 captures, including the 14 Woyofal Xam Xam local demo captures and the 10 Data Lab captures with their provenance notes) and optional demo wording (no demo URL configured).
7. Data Lab enrichment (ADR-027): eight workflow cards (one per workflow), eight Colab notebooks/links on branch `staging`, Space links and verification status notes, source results/limits and 10 captures.
8. Final spelling/voice consistency check before deployment.
