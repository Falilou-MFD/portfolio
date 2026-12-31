# CONTENT PLAN — Editorial Strategy and Page Outlines

| Field | Value |
|---|---|
| Status | **Implemented v0.6 — owner review and deployment approval pending** |
| Last updated | 2026-12-30 |
| Source of project facts | `content/site.mjs` + owner answers in `MISSING_INFORMATION.md` |
| Rule | No unverified fact is published; unresolved items are omitted rather than invented |

---

## 1. Editorial positioning

**One-sentence positioning (proposal):**
> Je conçois des solutions de données et des applications utiles, à la croisée de la data, de l'IA, de l'ingénierie et de la santé.

> I build useful data solutions and applications at the intersection of data, AI, engineering and health.

**Tone:** precise, sober, honest about scope. No superlatives ("passionné", "expert", "innovant") without evidence. No growth-marketing language.

**Voice:** first person singular. The site is a personal portfolio, not a company.

**Reading level:** accessible to a non-specialist recruiter; technical details available in a dedicated block.

---

## 2. Audience priorities

| Priority | Audience | Reading mode | What must be obvious in 10 seconds |
|---|---|---|---|
| 1 | Recruiters (data, health, full-stack) | Skim | Role, stack, project maturity, contact |
| 2 | Technical reviewers | Read details | Verified technologies, links to code, honest limits |
| 3 | Academic contacts | Read research page | Interest areas, academic projects, no overstated expertise |
| 4 | Peers / community | Browse | Public demos, GitHub, Hugging Face |

---

## 3. Ordering and hierarchy

The site separates **professional experiences** from **personal, academic and collective projects**. They do not share the same card template or the same status vocabulary.

### Featured on the home page (proposal)

1. **SangConnect** — collective award project, strong social impact narrative.
2. **Woyofal Xam Xam** — full-stack + DevOps, concrete utility.
3. **Data Lab** — demonstrates the ML workflow with live demos.
4. **COVID-19 Dashboard** — health/data orientation (once details are available).

### Experience section order (reverse chronological — mandatory)

| Order | Entry | Period | Rationale |
|---|---|---|---|
| 1 | Professional Experience — Data & Reporting (anonymized) | March – December 2026 | Most recent; confidentiality-protected |
| 2 | Société Africaine de Raffinage (SAR) — Business Intelligence | August 2025 (1 month) | First professional immersion; named organization |

Each experience displays: organization (when publishable), descriptive title, period, domain, short summary, missions/contributions, technologies actually used, FR + EN.

### Projects index order

| Order | Entry | Rationale |
|---|---|---|
| 1 | SangConnect | Highest visibility, award, collective work |
| 2 | Woyofal Xam Xam | Most complete technical stack |
| 3 | Data Lab | Public, interactive, verifiable |
| 4 | COVID-19 Dashboard | Academic + health alignment |
| 5 | Hifz | Personal mobile project, in progress |
| 6 | Pass'Tranquille | Course prototype, unofficial demo network |
| 7 | TAM — Touba Assistance Médicale | Personal prototype in development |
| 8 | ECG image classification | Academic computer vision research demonstrator (V2) |
| 9 | Chatbot-Gouvernement | Personal RAG document assistant prototype, non-featured |

Research Interests positions the health/data narrative on its own `/research/` page and is excluded from the projects index.

> Order is editorial, not chronological. Professional experiences are **not** listed in the Projects index; they live in `/experience` (or the Experience section). Order can change after owner review.

---

## 4. Page-by-page outline

### 4.1 Home (`/`)

| Block | Content | Source | Status |
|---|---|---|---|
| Hero | Name, positioning, 3 CTAs (Projects, CV, Contact) + facts panel | `content/site.mjs` | Implemented |
| Projets & réalisations / Projects & Work | 3 featured projects | `content/site.mjs` | Implemented |
| Experience teaser | 2 entries, most recent first (Mar–Dec 2026; SAR Aug 2025) | `content/site.mjs` | Implemented |
| Focus areas | Data · Health · Web/Mobile | `content/site.mjs` | Implemented |
| About teaser | Positioning + 2 sentences + profiles | `content/site.mjs` | Implemented |
| Profiles | GitHub, Hugging Face, LinkedIn | Audit | Implemented |
| Contact CTA | Direct email + `mailto:` form | `content/site.mjs` | Implemented |

### 4.2 Projects index (`/projects`)

- Intro sentence (1–2 lines).
- Nine project records: SangConnect, Woyofal Xam Xam, Data Lab, COVID-19 Dashboard, Hifz, Pass'Tranquille, TAM, ECG and Chatbot-Gouvernement; the Research entry is excluded from the project index.
- Implemented filters: All / Data / AI / Health / Web / Mobile / Academic, with an empty state.
- No repository count, no "32 projects" claim.

### 4.3 Project detail template

1. Title + tagline
2. Status badge(s)
3. Context (academic / hackathon / personal / professional)
4. Problem (2–3 sentences)
5. **Personal contribution** (highlighted block)
6. Approach / features (bullet list)
7. Verified stack (grouped)
8. Results (only if documented — otherwise omitted)
9. Limitations (neutral)
10. Links (repo, demo, Space)
11. Media (only approved assets)
12. Confidentiality notice (if applicable)

### 4.4 Experience (`/experience`)

Reverse chronological order. Two entries only at this stage.

| Block | Entry 1 — anonymized | Entry 2 — SAR |
|---|---|---|
| Organization | "Confidential" (withheld) | Société Africaine de Raffinage (SAR) |
| Title | Professional Experience — Data & Reporting | Business Intelligence immersion |
| Period | March – December 2026 | August 2025 (1 month) |
| Domain | Data Processing, Reporting & Digital Solutions | Business Intelligence — Oil & Gas |
| Summary | 1–2 sentences, no identifier | 1–2 sentences, discovery + comparative study |
| Missions | Role-level data, reporting and operational-tracking contribution; no project name | 5 confirmed activities |
| Tools | Generic tools only: PostgreSQL, DuckDB, Airflow, Reflex, Docker, Keycloak | Microsoft Power BI, SAP Analytics Cloud |
| Guardrail | No internal name, data, screenshot, architecture; not "deployed in production" | No production BI delivery, no operational dashboard, no full-mastery claim |
| Notice | Mandatory confidentiality notice | Optional precision notice (immersion) |

No result metric, logo or internal visual is displayed for either entry.

### 4.5 About (`/about`)

- Positioning statement, profile summary, public profiles.
- Education: ESP-UCAD Master IA & Big Data (in progress), DIT Licence Big Data, FMPO-UCAD initial medical sciences.
- Skills grouped by category; languages: French native, English professional.
- Link to the sanitized online CV at `/fr/cv/` or `/en/cv/`.

### 4.6 Research (`/research` or section)

- Interest statement: Computational Health, Public Health, Epidemiology, AI in Healthcare, Health Data Science.
- Supporting academic work: COVID-19 dashboard, ECG project.
- Explicit "no publications yet" framing (without apology).
- TODO: courses, readings, intended direction.

### 4.7 Contact (`/contact`)

- Direct email link and a `mailto:` form with name, email, subject and message.
- LinkedIn, GitHub, Hugging Face.
- No phone number or postal address published.

---

## 5. Per-entry content checklist

Each entry page is "ready" only when:

- [ ] FR content written and reviewed.
- [ ] EN content written and reviewed.
- [ ] Personal contribution stated explicitly.
- [ ] Status badge assigned.
- [ ] Stack verified item by item.
- [ ] Results removed or documented.
- [ ] Limitations written.
- [ ] Links tested.
- [ ] Media approved with alt text (or none).
- [ ] Experience entry: organization publication approved (SAR) or anonymization verified (2026).
- [ ] Experience entry: no production-deployment claim.
- [ ] Confidentiality review done (for the professional entries).
- [ ] TODOs resolved.

---

## 6. Content status matrix

| Entry | FR | EN | Facts verified | Contribution stated | Status badge | Publishable |
|---|---|---|---|---|---|---|
| SangConnect | Draft | Draft | Partial | Yes (scope TODO) | Yes | **No** — award TODO |
| COVID-19 Dashboard | Draft | Draft | No | No (TODO) | Yes | **No** |
| Woyofal Xam Xam | Draft | Draft | Yes | Partial | Yes | **No** — screenshot/disclaimer |
| Hifz | Draft | Draft | No | Yes (solo) | Yes | **No** — scope TODO |
| Professional Experience (anonymized) | Draft | Draft | Period/domain only | No (TODO) | Yes | **No** — sanitization |
| SAR — Business Intelligence | Draft | Draft | Owner-stated | Yes | Yes | **Conditional** — dates, study, naming sign-off |
| Data Lab | Draft | Draft | Yes | Yes | Yes | **Yes, with edits** |
| Research Interests | Draft | Draft | No (no publications) | N/A | Yes | **Yes, with edits** |

---

## 7. SEO and metadata plan

| Page | Title (FR) | Title (EN) | Description |
|---|---|---|---|
| Home | Mouhamadou Falilou DIAGNE — Data, IA & santé | Mouhamadou Falilou DIAGNE — Data, AI & Health | Positionnement en une phrase |
| Projects | Projets — Portfolio | Projects — Portfolio | Sélection de projets data, web et santé |
| Experience | Expérience — Parcours professionnel | Experience — Professional Background | Expériences professionnelles en data, reporting et BI |
| SAR | SAR — Business Intelligence | SAR — Business Intelligence | Immersion professionnelle en Business Intelligence |
| SangConnect | SangConnect — Plateforme de don du sang | SangConnect — Blood Donation Platform | Projet collectif — DIT Hackathon 2026 |
| COVID-19 | Tableau de bord COVID-19 (R Shiny) | COVID-19 Monitoring Dashboard (R Shiny) | Projet académique |
| Woyofal | Woyofal Xam Xam — Simulation de recharge | Woyofal Xam Xam — Recharge Simulation | Prototype académique |
| Data Lab | Data Lab — Expérimentations ML | Data Lab — ML Experiments | Démos publiques |
| ECG | Classification d'images ECG | ECG Image Classification | Démonstrateur académique de vision par ordinateur |
| Chatbot-Gouvernement | Chatbot Gouvernement — assistant documentaire | Government Chatbot — Document Assistant | Assistant documentaire RAG (démonstration locale simulée) |
| Research | Intérêts de recherche | Research Interests | Santé computationnelle |

Requirements:

- Unique title and description per page and per language.
- `hreflang` alternates FR/EN.
- Open Graph image: **TODO** (needs a design asset).
- No keyword stuffing; no invented credentials.

---

## 8. Editorial rules

### Do

- Use concrete verbs: "conçu", "développé", "présenté", "exploré".
- Name the context: academic, hackathon, personal, professional.
- Distinguish professional experiences from personal, academic and collective projects.
- Separate **project outcome** from **personal contribution**.
- Say "prototype", "academic project", "experiment", "immersion" when true.
- Keep sentences short (≤ 25 words where possible).

### Don't

- Don't say "expert", "passionné", "innovant", "révolutionnaire".
- Don't claim a metric, user count, accuracy, or award without evidence.
- Don't imply code authorship for collective projects.
- Don't use "nous" for solo work or "je" for team work without precision.
- Don't publish screenshots containing real people, data, or third-party logos.
- Don't present the March–December 2026 experience as deployed in production.
- Don't present SAR as production BI delivery or full platform mastery.
- Don't hide limitations; state them once, neutrally.

### Forbidden formulations (examples)

| Avoid | Replace with |
|---|---|
| "Modèle ML avec 95 % d'accuracy" | "Démonstrateur académique de vision par ordinateur — résultats mesurés sur 71 images de test, limites explicites" |
| "Application utilisée par des centaines d'utilisateurs" | "Prototype non déployé" |
| "Expert en Hadoop, Spark, Kafka" | "Technologies utilisées : [liste vérifiée par projet]" |
| "Projet primé" (without details) | "Projet primé — [nom du prix à confirmer]" |
| "J'ai déployé une solution BI en production" | "Immersion : découverte, exploration et étude comparative" |
| "Solution de reporting déployée" | "Contribution à une solution interne, détails confidentiels" |

---

## 9. Workflow

```
1. Owner answers integrated into content/site.mjs
2. FR + EN implemented and checked for parity
3. Static site built and verified
4. Owner reviews the generated site and remaining choices
5. Owner signs off on each entry
6. Content frozen → deployment
```

Review gates:

| Gate | Owner action | Output |
|---|---|---|
| G1 | Validate entry list and ordering | Approved list |
| G2 | Validate award, contribution, status | Fact sheet |
| G3 | Validate both professional entries: SAR wording + anonymized wording | Sanitized text |
| G4 | Validate media | Approved assets |
| G5 | Validate FR + EN | Content freeze |

---

## 10. Open content questions

1. Sign off Pass'Tranquille and TAM (added non-featured in ADR-022), including TAM public naming/association scope and contribution wording.
2. Sign off updated Hifz MVP copy and the nine screenshot galleries/captions/notes (120 captures; ADR-021/024/025/026/027), including the 14 Woyofal Xam Xam local demo captures, the 10 Data Lab captures, the six ECG V2 result figures and the 20 Chatbot-Gouvernement simulated-demo captures.
3. Sign off on the anonymized 2026 experience wording and final FR/EN copy.
4. Sign off the ECG V2 entry (year, contribution wording, optional homepage/CV featuring) added in ADR-024, the Chatbot-Gouvernement entry (status/year, contribution wording, GitHub-only link, 20 captures and simulated-demo disclosure) added in ADR-025, the Woyofal Xam Xam local demo gallery/provenance note added in ADR-026, and the Data Lab enrichment (eight workflow cards, one per workflow, eight Colab notebooks/links, existing Hugging Face Space status notes, source results/limits and 10 captures) added in ADR-027; decide whether `Sante_Front` or `projet_fin` should be added later.
5. Should any project get an authorized public interactive demo URL? (none configured; ADR-019)
6. Should the research page keep its construction/maintenance notice?
7. Vercel configuration, domain and explicit production deployment authorization (ADR-020).
