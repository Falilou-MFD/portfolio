# PROJECT SPECIFICATION — Professional Portfolio

| Field | Value |
|---|---|
| Document status | **Implemented v0.7 — owner review and deployment approval pending** |
| Owner | Mouhamadou Falilou DIAGNE |
| Last updated | 2026-12-31 |
| Scope of this version | Implemented static portfolio, content rules, design system, CV sanitization, nine project galleries (120 captures), optional demo mechanism, Data Lab enrichment, ECG V2 and Chatbot-Gouvernement entries and new entries pending sign-off |

> This file records the specification and its implementation state. Requirements marked **TODO** or **PENDING** remain owner decisions; implemented items are reflected in `PROJECT_STATUS.md`.

---

## 1. Context

The owner is building a bilingual (French / English) professional portfolio intended to present:

- selected technical projects,
- the owner's actual personal contribution to each project,
- research interests in Computational Health, Public Health, Epidemiology, AI in Healthcare and Health Data Science,
- links to public code and experimentation profiles (GitHub, Hugging Face).

The portfolio is **content-first**: implementation began only after the content catalog, audit and owner answers were integrated. Final copy review and deployment authorization remain with the owner.

---

## 2. Objectives

| ID | Objective | Success criterion |
|---|---|---|
| O1 | Present 12 curated entries: 9 projects + 1 research focus + 2 professional experiences | Each entry has FR + EN content, verified stack, explicit contribution, explicit status |
| O2 | Avoid misrepresentation | No invented metrics, awards, datasets, results, or technologies |
| O3 | Protect confidentiality | No confidential employer / client / internal project name, screenshot, data or architecture is published; the named SAR experience is limited to owner-approved public facts |
| O4 | Provide traceable content | Every claim is either verified in a public source or marked TODO; screenshot galleries state their provenance/demo-data status |
| O5 | Deliver a static bilingual site | 37 generated pages, FR/EN parity, responsive layout and verified accessibility |

## 3. Non-objectives

- No modification, deletion, or rewriting of public repositories.
- No publication of confidential professional material.
- No claim of model performance that is not documented.
- No deployment before explicit owner approval.

---

## 4. Target audiences

| Audience | What they need |
|---|---|
| Recruiters (data / health / full-stack) | Clear role, contribution, stack, maturity of each project |
| Technical reviewers | Links to code/demos, honest limitations, verifiable technologies |
| Academic contacts | Research interests and academic project context |
| General visitors | Short, readable project summaries in FR and EN |

---

## 5. Scope (validated list)

The portfolio distinguishes four natures: **professional experiences**, **personal projects**, **academic projects**, and **collective contributions**. Professional experiences live in the Experience section; the other entries live in Projects / Research.

| # | Entry | Nature | Public evidence found |
|---|---|---|---|
| 1 | SangConnect | DIT Hackathon 2026 collective project (award) | GitHub repository `SangConnect_bis` (code), no award documentation |
| 2 | Woyofal Xam Xam | Academic prototype (prepaid electricity simulation) | GitHub repository `Projet_DevOPS_L3` |
| 3 | Data Lab | Python data analysis / ML experiments | Six GitHub repositories + four existing Hugging Face Spaces + eight Colab notebooks in the portfolio + 10 labelled captures (ADR-027); the ECG project moved to its own entry on 2026-12-30 |
| 4 | COVID-19 Monitoring Dashboard | Completed academic project (R / R Shiny) | Public GitHub V2 repository + live Shiny demo (owner-supplied, 2026-12-29) |
| 5 | Hifz | Personal Flutter application, in development | Public repository + local Flutter web build (updated 2026-12-29) |
| 6 | Pass'Tranquille | Academic/course prototype, unofficial demonstration network | Public repository + 14 local demo captures with OpenStreetMap basemap; owner confirmed course/generated data; wording pending sign-off |
| 7 | TAM — Touba Assistance Médicale | Personal prototype, in development | Public repository + local demo run; naming/role/status pending owner sign-off |
| 8 | ECG image classification | Academic computer-vision research demonstrator (V2) | Public GitHub V2 branch + Colab notebook (owner-supplied, 2026-12-30) + verified test metrics/model card/report + 6 result figures; copy/year/contribution pending sign-off |
| 9 | Professional Experience — Data & Reporting (anonymized) | Professional experience (confidential) | **None by design** |
| 10 | Société Africaine de Raffinage (SAR) — Business Intelligence | Professional experience (1-month immersion, Aug 2025) | **None public** (owner-stated) |
| 11 | Research Interests | Computational Health, Public Health, Epidemiology, AI in Healthcare, Health Data Science | No publications found |

### 5.1 Professional experiences (owner update, 2026-12-07)

Both experiences are **confirmed by the owner**. They must remain visually and structurally distinct from personal/academic/collective projects.

| Field | Anonymized experience | SAR |
|---|---|---|
| Period | March – December 2026 | August 2025 (1 month) |
| Organization | **Withheld** (confidentiality) | Société Africaine de Raffinage — publishable |
| Domain | Data Processing, Reporting & Digital Solutions | Business Intelligence — Oil & Gas |
| Confirmed technologies | Generic tools only: PostgreSQL, DuckDB, Airflow, Reflex, Docker, Keycloak | Microsoft Power BI, SAP Analytics Cloud |
| Confirmed activities | Data processing, reporting and internal operational-tracking contribution at role level; no internal project name | BI environment discovery, terminology/uses, exploration of both platforms, comparative study, industrial Oil & Gas context |
| Must not claim | Production deployment; internal names/data/screenshots/architecture; the internal project name; unconfirmed missions | Production BI delivery; operational dashboards; full mastery of both platforms |
| Order | 1st (most recent) | 2nd |

Editorial position for SAR: a **first professional immersion** in BI, framed as technology exploration and comparative analysis — never as delivered production BI work.

Editorial position for the anonymized experience: role-level description of data processing, reporting and an internal operational-tracking solution, stated as a contribution, not as a production deployment. It must **not** display the internal project name or any identifying detail.

## 6. Functional requirements (portfolio, for the later phase)

| ID | Requirement | Priority |
|---|---|---|
| F1 | Bilingual FR/EN for every content block | Must |
| F2 | Project detail page with: context, contribution, stack, status, links, media | Must |
| F3 | Explicit status label on every project (see taxonomy) | Must |
| F4 | Explicit "personal contribution" block on every project | Must |
| F5 | Two professional entries: SAR (named, approved facts) and anonymized Data & Reporting (no identifying detail) | Must |
| F6 | Links to GitHub, Hugging Face, LinkedIn | Must |
| F7 | Online CV, sanitized and printable | Must — implemented; original PDFs withheld |
| F8 | Contact method | Must — direct email + `mailto:` form |
| F9 | Responsive layout, keyboard navigation, accessible contrast | Must — implemented and verified |
| F10 | Per-page metadata, language alternates, Open Graph | Should — metadata and `hreflang` implemented |
| F11 | Filters by theme (Health, Data, Web, Mobile) | Could — implemented |
| F12 | Dark mode | Could — implemented with persisted preference |
| F13 | Experience section ordered most-recent first (Mar–Dec 2026, then Aug 2025) with organization/period/domain/summary/missions/tools per entry | Must |
| F14 | Screenshot galleries with localized captions/alt, provenance/data notes, lightbox and no-JS fallback for projects with approved media | Should — implemented on 8 projects |
| F15 | Optional click-to-load demo iframe only for an owner-authorized public HTTPS app, with localized label and data note | Could — mechanism implemented; no URL configured |

## 7. Status taxonomy (implemented)

| Label | FR | Meaning |
|---|---|---|
| `award` | Projet primé | Recognized by a competition jury — award details must be documented |
| `completed` | Terminé | Delivered and closed |
| `in-progress` | En cours | Actively developed |
| `prototype` | Prototype | Functional demonstration, not production |
| `academic` | Projet académique | Course / university context |
| `professional` | Expérience professionnelle | Professional experience (publishable facts) |
| `confidential` | Confidentiel | Professional experience whose details are intentionally withheld |
| `research` | Axe de recherche | Interest area, not a deliverable |

A project may carry a **nature** and a **state**; e.g. Woyofal = `academic` + `prototype`.

## 8. Content governance rules

1. **No fabricated metrics.** Any number (users, accuracy, revenue, time saved) must come from a verifiable source or be removed.
2. **Verified technologies only.** A technology is listed only if it is visible in the repository, explicitly stated by the owner, or documented in a public artifact.
3. **Contribution honesty.** For collective work, the owner's contribution is stated explicitly; code authorship is never implied when it does not exist.
4. **Confidentiality by default.** Each professional experience is described only at the level the owner approves: SAR at organization/domain level with confirmed facts; the 2026 experience at role/domain level with no identifying detail.
5. **Missing information is marked TODO**, never filled with plausible guesses.
6. **Translation parity.** FR and EN must carry the same meaning; EN is not an automatic literal translation.
7. **Evidence over adjectives.** Prefer "developed with X" over "expert in X".

## 9. Deliverables

| File | Purpose |
|---|---|
| `content/site.mjs` | Bilingual content source |
| `src/components.mjs` | React SSR pages and layout |
| `src/routes.mjs` | Localized route helpers |
| `scripts/build.mjs` | Static generator |
| `scripts/check.mjs` | Parity, link and leak checks |
| `public/assets/styles.css` | Implemented design system |
| `public/assets/app.js` | Theme, filters, galleries/lightbox, click-to-load demos, mailto form, CV print |
| `public/assets/projects/` | Approved project screenshots grouped by slug |
| `PROJECT_SPEC.md` | This document |
| `ARCHITECTURE.md` | Implemented content and technical architecture |
| `DESIGN_SYSTEM.md` | Implemented editorial design system |
| `DECISIONS.md` | Decision log (ADR) |
| `CONTENT_PLAN.md` | Editorial plan, page outlines, workflows |
| `PROJECT_CATALOG.md` | Historical bilingual structured content for the initial 8 entries (current source: `content/site.mjs`) |
| `REPOSITORY_AUDIT.md` | GitHub + Hugging Face audit |
| `TRANSLATION_STATUS.md` | FR/EN status and glossary |
| `MISSING_INFORMATION.md` | Consolidated TODOs and blocking questions |
| `PROJECT_STATUS.md` | Consolidated status of every entry and of the content phase |

## 10. Deployment stop condition

Deployment does **not** start until:

- the owner reviews the generated site and finals FR/EN copy,
- the owner approves the anonymized 2026 experience wording and generic tool list,
- the owner signs off the Pass'Tranquille, TAM, updated Hifz, ECG V2 and Chatbot-Gouvernement wording plus the eight screenshot galleries (ADR-021/022/024/025/026), including the Woyofal Xam Xam local demo gallery,
- the owner approves the online CV and sanitized downloadable PDFs (ADR-018),
- the owner approves Vercel as final host, the domain, and explicitly authorizes deployment (ADR-020),
- any interactive demo URL is separately authorized (ADR-019).

## 11. Open questions (summary)

- Sign-off on Pass'Tranquille contribution/status wording and data note.
- Sign-off on TAM public naming, association scope, role/contribution and status.
- Sign-off on updated Hifz MVP wording and gallery captions.
- Sign-off on ECG V2 entry year, contribution wording, six result figures, GitHub V2/Colab links and optional homepage/CV featuring.
- Sign-off on Chatbot-Gouvernement status/year, contribution wording, GitHub-only link, 20 simulated-demo captures and explicit no-Gemini-key/no-affiliation disclosure.
- Whether `Sante_Front` or `projet_fin` should be added later.
- Whether any project gets an authorized public demo URL (none configured).
- Whether the research page keeps its construction/maintenance notice.
- Final Vercel configuration and domain.
- Final owner approval of all copy and media.
