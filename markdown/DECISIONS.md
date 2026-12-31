# DECISIONS — Architecture Decision Log

| Field | Value |
|---|---|
| Format | Lightweight ADR (Context / Decision / Status / Consequences) |
| Last updated | 2026-12-30 |

Status values: `ACCEPTED` (owner-validated), `IMPLEMENTED` (applied in code after owner authorized implementation; final content approval remains separate), `PROPOSED` (agent recommendation, pending), `PENDING` (not decided), `SUPERSEDED`.

> Only the owner can move a decision from `PROPOSED` to `ACCEPTED`. `IMPLEMENTED` records what the code does, not a final content sign-off.

---

## ADR-001 — Content before implementation

**Status:** SUPERSEDED (owner authorized implementation on 2026-12-07/08)

**Context:** The portfolio had no validated content, and several projects carried unverifiable or confidential elements. Building UI first would have forced content to be invented or patched afterwards.

**Decision (historical):** Freeze frontend development until the content catalog and audit were reviewed and owner answers were integrated.

**Consequences:**
- The content model and owner answers were established before implementation.
- Implementation could proceed from `content/site.mjs` rather than invented copy.
- Final content freeze and deployment approval remain separate owner decisions.

---

## ADR-002 — Bilingual FR/EN with a single content source

**Status:** IMPLEMENTED

**Context:** The owner works in French and targets international opportunities. Duplicating pages in two languages creates drift.

**Decision:** Model each project as one record containing `fr` and `en` blocks; UI strings live in separate dictionaries.

**Consequences:**
- Translation parity is checkable.
- The site can later be static or dynamic without rewriting content.
- Source language and review workflow must be confirmed (see ADR-010).

---

## ADR-003 — No fabricated metrics or results

**Status:** IMPLEMENTED (hard rule)

**Context:** Several repositories describe *expected* performance (e.g. ECG accuracy "85–95%") rather than measured results. Hugging Face Spaces have no model cards.

**Decision:** Any metric not documented in a verifiable artifact is omitted from the portfolio.

**Consequences:**
- Some projects will look less "impressive" but remain defensible in an interview.
- The ECG project is described as a research demonstrator, not a validated diagnostic tool. Since 2026-12-30, the V2 entry publishes only measured results verified in `results/test_metrics.json` and its figures; expected ranges remain excluded.
- The Woyofal "ML recommendation" is described as rule-based logic, not machine learning.

---

## ADR-004 — Confidential professional experience

**Status:** IMPLEMENTED (owner instruction)

**Context:** The owner has an internal data and reporting experience that cannot be disclosed.

**Scope:** This ADR governs the **anonymized March–December 2026 experience**. The named Société Africaine de Raffinage (SAR) experience is governed by ADR-015.

**Decision:** Publish only a role-level description: mission type, transferable skills, and a confidentiality notice. No company name, project name, screenshot, dataset, metric, or internal architecture.

**Consequences:**
- The entry stays credible without exposing the employer.
- Exact wording requires owner approval.
- Technology names are included only if the owner confirms they are non-identifying.

---

## ADR-005 — Verified technologies only

**Status:** IMPLEMENTED

**Context:** Profile README badges and repository topics overstate the stack (e.g. Hadoop, Kafka, Spark appear as badges with no corresponding project).

**Decision:** A technology is listed for a project only if it is visible in that project's code/config or explicitly confirmed by the owner. Profile-level badges are not evidence.

**Consequences:**
- Skills section and project stacks may differ.
- Each stack item should be traceable during review.

---

## ADR-006 — Curated project list, not an exhaustive repository list

**Status:** IMPLEMENTED

**Context:** 32 public repositories exist; most are course exercises, empty repositories, or prototypes. Publishing all of them dilutes the portfolio.

**Decision:** Present the 8 owner-validated entries (6 projects/positioning + 2 professional experiences). Additional public projects (Pass'Tranquille, ECG, attendance app) are proposed as *optional* candidates pending owner decision.

**Consequences:**
- The repository audit remains internal documentation.
- Old exercises are not linked from the portfolio.
- **Update (2026-12-29, ADR-022):** the curated list became 10 entries — 7 projects (SangConnect, Woyofal Xam Xam, Data Lab, COVID-19 dashboard, Hifz, Pass'Tranquille, TAM), 1 research focus and 2 professional experiences. Pass'Tranquille and TAM were added as non-featured entries from public repository evidence; contribution/status wording awaits owner sign-off.
- **Update (2026-12-30, ADR-024):** the curated list became 11 entries — 8 projects (the seven above plus ECG), 1 research focus and 2 professional experiences. ECG was added as a non-featured academic entry from its owner-supplied GitHub V2 branch and Colab notebook; its final wording awaits owner sign-off. `Sante_Front` and `projet_fin` remain optional candidates.
- **Update (2026-12-30, ADR-025):** the curated list is now 12 entries — 9 projects (the eight above plus Chatbot-Gouvernement), 1 research focus and 2 professional experiences. Chatbot-Gouvernement was added as a non-featured prototype from its owner-supplied public GitHub repository with 20 clearly labelled simulated-demo captures; its final wording awaits owner sign-off.

---

## ADR-007 — Explicit status taxonomy

**Status:** IMPLEMENTED

**Context:** "Project" can mean an award-winning prototype, a course assignment, a confidential mission, or an interest area. Mixing them misleads visitors.

**Decision:** Every entry carries at least one status from the taxonomy in `PROJECT_SPEC.md` §7, rendered as a text badge. `professional` (named experience) and `confidential` (withheld details) are distinct labels.

**Consequences:**
- Visitors can calibrate maturity instantly.
- Research interests are clearly not presented as shipped products.

---

## ADR-008 — No repository modification in this phase

**Status:** ACCEPTED (owner instruction)

**Context:** The audit identified hygiene and security issues in public repositories.

**Decision:** The audit only reports. No repository is edited, archived, renamed or deleted.

**Consequences:**
- Remediation is proposed in `MISSING_INFORMATION.md` and executed only on owner request.
- Links to risky repositories are not published.

---

## ADR-009 — Media requires explicit approval

**Status:** IMPLEMENTED (extended by ADR-021 — screenshot galleries now published under provenance notes)

**Context:** Most projects have no usable screenshots; some artifacts may contain personal or third-party data.

**Decision:** Every image is approved individually and stored with FR/EN alt text. Unapproved media is not rendered.

**Consequences:**
- Some pages launch with no screenshot; this is acceptable.
- Third-party logos (SENELEC, Woyofal, hospitals) are avoided.
- **Update (2026-12-29):** approved captures for COVID-19 dashboard, SangConnect, Hifz, Pass'Tranquille and TAM are published in labelled galleries; each gallery states its provenance and the nature of its data (ADR-021). No screenshot of the confidential 2026 experience is published.

---

## ADR-010 — French as canonical source language

**Status:** IMPLEMENTED

**Context:** The owner writes in French; the task requires equivalent English content.

**Decision (proposed):** Write FR first, derive EN, then have the owner review both.

**Consequences:**
- Translation status is tracked per project.
- EN is adapted, not machine-translated verbatim.
- Requires confirmation because the owner may prefer EN-first for international recruiters.

---

## ADR-011 — Frontend stack: React SSR to static HTML

**Status:** IMPLEMENTED (owner authorized implementation; deployment approval remains separate)

**Context:** The site has static entries, two languages and no runtime data. A client-side SPA would add routing complexity and weaken direct deep links; a heavy framework would add unnecessary operational weight.

**Decision:** Build with React and `react-dom/server`'s `renderToStaticMarkup`, generated by a Node script into plain HTML. Use no Vite, no client router and no CSS framework. Keep `content/site.mjs` as the source of truth.

**Consequences:**
- Every route is a real HTML file with correct metadata and `hreflang`.
- JavaScript is only needed for theme, filters, gallery enhancement, optional click-to-load demos and the mailto form.
- **Update (2026-12-29):** the site now has ten entries, uses React 19 (already declared in `package.json`: `react`/`react-dom` `^19.3.1`), and still renders to static HTML.
- The build runs with `npm run build`; `dist/` is directly deployable.
- The owner must approve the final stack before deployment.

---

## ADR-012 — Visual identity from the supplied design references

**Status:** IMPLEMENTED (owner supplied `design/`; final visual sign-off pending)

**Context:** The owner supplied `design/design-spec.html` and the portfolio UI artboards. The design copy and extra projects were not authoritative, but the visual system was usable.

**Decision:** Adopt the editorial system: paper `#FAFAF7`, alt `#EEEEE8`, ink `#0F1B2D`, muted `#4A5568`, line `#CFCEC6`, accent `#1F4FD8`; dark equivalents; Inter/system typography; numbered sections, flat rules, editorial bands and a dark footer. Keep the previously validated content, not the design's invented copy.

**Consequences:**
- `public/assets/styles.css` implements the tokens and components.
- Dark mode, filters, CV print and responsive layouts are part of the implementation.
- The owner can still request visual adjustments before deployment.

---

## ADR-013 — Handling unverifiable project claims

**Status:** IMPLEMENTED

**Context:** SangConnect is described by the owner as award-winning, but the repository contains no award evidence. Conversely, the repository code exists but the owner's contribution is ideation/presentation.

**Decision:** Separate *project outcome* from *personal contribution*. State the award as "owner-stated, pending evidence" internally; publish only after the owner supplies the award name/date/rank. Never imply code authorship.

**Consequences:**
- The SangConnect entry needs owner input before publication.
- The portfolio distinguishes "what the project achieved" from "what I did".

---

## ADR-014 — Handling "expected" vs "measured" results in project pages

**Status:** IMPLEMENTED

**Context:** The original `projet_ecg` README listed expected accuracy ranges; Spaces have no documented metrics. The owner later supplied the V2 repository branch and Colab notebook, whose measured test results are versioned in `results/test_metrics.json`.

**Decision:** Do not display expected ranges as achievements. Publish only measured results backed by verifiable artifacts, together with limitations and baselines. For ECG V2, report the verified test metrics (71 unique test images, 57.7% accuracy, 0.540 macro-F1, 0.862 macro-AUROC), the baseline comparison and clinical limits; never present the project as a medical device.

**Consequences:**
- ECG content focuses on method, measured V2 results and limits; expected ranges stay out of the site.
- No dashboard-style "accuracy" widgets without evidence.

---

## ADR-015 — Two professional experiences, distinct and ordered

**Status:** ACCEPTED (owner instruction, 2026-12-07) / IMPLEMENTED — final owner review of wording remains pending

**Context:** The owner provided confirmed details for a first professional experience (Société Africaine de Raffinage, August 2025, BI/Oil & Gas) and clarified the period/domain of the existing anonymized professional experience (March–December 2026, Data Processing/Reporting/Digital Solutions).

**Decision:**
- Present **two separate professional experience entries**, in reverse chronological order: (1) anonymized Data & Reporting (Mar–Dec 2026), (2) SAR (Aug 2025).
- SAR may be named (publicly known organization) with only owner-confirmed facts: 1-month BI immersion, Power BI/SAP Analytics Cloud discovery and comparative study, Oil & Gas context. No claim of production BI delivery, operational dashboard deployment, or full platform mastery.
- The Mar-Dec 2026 experience remains strictly anonymized (ADR-004 applies fully). No company name, no internal project name (withheld), no internal data/screenshots/code/sensitive business info/identifiable architecture, not presented as deployed in production. Only confirmed contributions are publishable; doubtful items go to `MISSING_INFORMATION.md`.
- This update **adds** SAR and **refines** the anonymized entry; it does not replace or weaken ADR-003, ADR-004, ADR-008, or ADR-013.

**Consequences:**
- The validated list grows from 7 to 8 portfolio entries (2 professional experiences + 6 existing entries).
- `PROJECT_SPEC.md`, `PROJECT_CATALOG.md`, `CONTENT_PLAN.md`, `MISSING_INFORMATION.md`, `TRANSLATION_STATUS.md`, and `PROJECT_STATUS.md` must reflect the two experiences.
- Any mission not explicitly confirmed for the anonymized experience remains a TODO, not content.

---

## ADR-016 — Withhold original CV PDFs; publish only a sanitized online CV

**Status:** ACCEPTED (owner security requirement) / IMPLEMENTED / SUPERSEDED IN PART BY ADR-018

**Context:** The original CV PDFs contain a confidential employer name, an internal project and 2026 tool details that must not be published. They were copied into `public/assets/cv/` during an earlier draft.

**Decision:** Remove the PDFs from `public/` and from `dist/`. Do not expose `download` links to them. Publish a bilingual HTML CV at `/fr/cv/` and `/en/cv/`, with the 2026 experience anonymized, and offer browser printing to PDF.

**Consequences:**
- No original PDF is copied into `public/` or `dist/`.
- The check script fails on any CV PDF or `download` link that is not explicitly allowlisted.
- A downloadable sanitized PDF requires a separate owner-approved artifact (see ADR-018).

---

## ADR-018 — Publish sanitized downloadable CV PDFs

**Status:** ACCEPTED (owner decision, 2026-12-13) / IMPLEMENTED

**Context:** The owner requested downloadable CV PDFs. The original files in `CV/` remain confidential, but the online CV pages are already sanitized and print-ready.

**Decision:** Generate one FR and one EN PDF from `/fr/cv/` and `/en/cv/` using Chromium print-to-PDF. Publish only these two artifacts in `public/assets/cv/`, link them with the `download` attribute, and add `.gitignore` exceptions for their exact filenames.

**Consequences:**
- The original `CV/` directory remains ignored; only the two sanitized PDFs are tracked and deployed.
- `scripts/check.mjs` enforces an allowlist: any other PDF in `dist/assets/cv` or any unauthorized PDF link fails the build check.
- The PDFs must be regenerated from the HTML pages whenever CV content changes.
- PDF text is audited for confidential strings after generation.

---

## ADR-017 — No client-side router

**Status:** IMPLEMENTED

**Context:** Deep links, language alternates and static hosting are required. A client router would add a dependency and require history fallback configuration.

**Decision:** Generate one HTML file per route and use relative links. The only client-side navigation is the root language redirect.

**Consequences:**
- The site works on any static host and from a local file tree.
- No route fallback rules are required.
- Internal links are verified by `scripts/check.mjs`.

---

## ADR-019 — Interactive project demos without publishing source code

**Status:** IMPLEMENTED (mechanism only, 2026-12-29) — owner request 2026-12-15; no public demo URL configured and per-project scope/authorization still pending

**Context:** The owner wants visitors to manipulate a project briefly: test app features, run charts, change values, and stay inside an immersive demo, without seeing the source code. Any JavaScript executed in a browser can still be inspected in devtools; absolute concealment is only possible when computation runs server-side. No project has an authorized public deployment yet.

**Decision (implemented mechanism + proposed scope):**
- Provide an optional `demo` field on an entry with an `embedUrl` (HTTPS), optional `externalUrl` (HTTPS), localized title/note and data note. The iframe is not in the initial HTML: a button loads it only after a click, with `sandbox`, `referrerpolicy` and lazy loading.
- Do not configure a demo URL until an already-public, owner-authorized app exists or a locally compiled synthetic demo has been approved. The code currently has no configured `embedUrl`/`externalUrl`.
- The originally proposed locally compiled minified bundle (no source map, synthetic/sanitized data) remains an option, not yet implemented.
- Use serverless functions only if logic or data must genuinely remain server-side.
- Never add confidential employer/client data, code, identifiers or 2026 project details to a demo.
- No GitHub or Hugging Face resource is created or modified without explicit owner approval (ADR-008).
- Every demo must be labelled FR/EN as synthetic/demo data and keep project outcome separate from personal contribution.

**Consequences:**
- `content/site.mjs`, `src/components.mjs`, `scripts/check.mjs` and the test suite now include a `demo` field, HTTPS validation and click-to-load frame support.
- Per-project scope, public app URL and deployment authorization remain owner decisions.
- The sandbox is an isolation precaution, not a security boundary; a minified bundle raises effort but is not concealment.

---

## ADR-020 — Final deployment target: Vercel

**Status:** PROPOSED (owner direction, 2026-12-15) — migration pending

**Context:** A protected Netlify staging deployment is being used for reviewer feedback. The owner has stated that the final deployment should be on Vercel instead.

**Decision (proposed):**
- Keep Netlify only for the temporary staging test.
- After feedback and content freeze, migrate to Vercel as the final Git-based static host.
- Production build: `npm run build && npm run check`, publish directory `dist/`.
- Vercel preview deploys must use the equivalent of `npm run build:preview && npm run check` so previews keep `noindex, nofollow`.
- Replace `netlify.toml` with `vercel.json` only if configuration is actually needed; the site itself remains provider-agnostic static output.
- Do not deploy to the final domain until the owner gives explicit authorization.

**Consequences:**
- Netlify stays configured for staging until the review is complete.
- The build script should eventually recognize Vercel preview environments, not only the `--preview` flag.
- Final domain and DNS remain owner decisions.
- No Vercel production deployment has been performed or authorized.

---

## ADR-021 — Project screenshot galleries with explicit data provenance

**Status:** IMPLEMENTED (2026-12-29; expanded to 9 galleries / 120 captures on 2026-12-31) — owner review/sign-off of wording and entries pending

**Context:** The owner wants immersive project previews, or multiple screenshots as a fallback when a reliable interactive demo is not available. Some projects have public repositories but no public deployment; local runs can display demo data.

**Decision:**
- Add a reusable `media` schema on entries: layout (`landscape`/`portrait`), provenance/data note and screenshot items with FR/EN alt text and caption.
- Render galleries after the entry header and before the entry body. Provide a 16:10 (or portrait) matte viewport, captions, counter, arrows, thumbnails and a JS lightbox using a native `<dialog>`; keep the first image visible without JavaScript and hide gallery/demo extras in print.
- Use real captures from the running app or captures supplied with the public repository. Label synthetic/demo data, local-web builds, demo databases and unofficial demonstration networks truthfully in the gallery note/captions.
- Published galleries were expanded on 2026-12-29 at the owner's request for 10–15 screenshots per project: COVID-19 dashboard (14 captures of the live public Shiny demo on shinyapps.io, historical project dataset of Our World in Data type ending 12/06/2022), SangConnect (15 local captures, synthetic demo accounts/data, simulated SMS), Hifz (12 portrait captures, local experimental Flutter web build with bundled corpus; web build still lacks passage persistence), Pass'Tranquille (14 local captures with demo dataset 2026.12-demo.1, unofficial demonstration network and verified OpenStreetMap basemap), TAM (15 local captures, synthetic demo accounts/data) — 70 captures total, all with FR/EN alt text, captions and provenance notes.
- **Update (2026-12-30, ADR-024):** added 6 result figures from the ECG V2 repository (`results/`: training curves, confusion matrix, ROC curves, calibration, Grad-CAM, prediction/abstention) with attribution to the CC BY 4.0 source dataset and a note that raw images are not versioned; total became 6 galleries / 76 captures.
- **Update (2026-12-30, ADR-025):** added 20 captures of Chatbot-Gouvernement's local React interface running against a simulated demo backend (no Gemini API key): answers and sources are built from the 9 corpus PDFs, while relevance scores are simulated. The gallery note, captions and entry notice explicitly state that these are demonstrations, not live Gemini output; total is now 7 galleries / 96 captures.
- **Update (2026-12-31, ADR-026):** added 14 captures of the Woyofal Xam Xam local Docker Compose run with synthetic demo accounts, a demo PostgreSQL database and the repository's historical obsolete tariff grid; the gallery note and captions document the demo provenance and non-affiliation. Total became 8 galleries / 110 captures.
- **Update (2026-12-31, ADR-027):** added 10 captures to Data Lab: one verified live public Hugging Face ClusterApp demo capture and nine graphical outputs from the source notebooks (Facebook PCA/KMeans, wheat elbow and k=3 clusters, diabetes confusion matrix, raisin PCA, student and car-price feature importance, car-condition and phone-condition confusion matrices), with a read-only provenance note. Total is now 9 galleries / 120 captures.
- Do not publish screenshots of the confidential 2026 experience or any third-party logo/media without approval.

**Consequences:**
- Screenshot assets live under `public/assets/projects/<slug>/` and are validated by `scripts/check.mjs` and tests.
- Media work does not change the featured project set or the sanitized CV PDFs.
- New entries/media remain subject to owner review before production.

---

## ADR-022 — Add Pass'Tranquille and TAM as non-featured entries; update Hifz scope

**Status:** IMPLEMENTED (2026-12-29) — contribution/status wording pending owner sign-off

**Context:** The owner approved adding Pass'Tranquille (course project, generated/illustrative data per owner answer) and requested immersive previews where possible. TAM is a public repository discovered during repo inspection. Hifz's public repository shows a more advanced MVP than the earlier “read and listen” wording.

**Decision:**
- Add **Pass'Tranquille** as a non-featured project entry: course project, unofficial demonstration network, no official GTFS, generated/illustrative schedules/lines/transfers, not deployed online; link to `https://github.com/Falilou-MFD/PassTranquille_Dakar_JOJ2026`. Treat the public repo description (React/FastAPI/PostgreSQL/PostGIS, RAPTOR routing engine, Leaflet, Docker Compose) as repository evidence pending owner sign-off.
- Add **TAM — Touba Assistance Médicale** as a non-featured project entry: prototype in development, Angular/Spring Boot/PostgreSQL/Keycloak, no public deployment; link to `https://github.com/Falilou-MFD/TAM`. Association naming, association scope and personal contribution/role are drafted from the public repository and still require owner confirmation.
- Update **Hifz** to the current MVP scope: passage library (Hafs/Warsh), reading, guided sessions, evaluations and tracking; audio, multi-device sync and group modes are explicitly absent; the experimental web build cannot save a passage. Link to `https://github.com/Falilou-MFD/Hifz`.
- Change the SangConnect repository link to `https://github.com/Falilou-MFD/SangConnect_bis`.
- Keep all three entries non-featured (`featured: false`), so the home page, CV pages and sanitized CV PDFs remain unchanged.

**Consequences:**
- The curated catalog grows from 8 to 10 entries and from 29 to 33 generated HTML pages; the check script and tests enforce the new counts.
- Pass'Tranquille/TAM wording, TAM public naming/association scope and Hifz copy must be confirmed by the owner before content freeze.
- Read-only inspection respected ADR-008; temporary local runs did not modify public repositories.

---

## ADR-023 — Soften the palette and rename the project section

**Status:** IMPLEMENTED (2026-12-29) — owner confirmation pending

**Context:** The owner reviewed the first visual direction and found the dark navy contrast too heavy in places. The requested corrections were a softer, lighter palette using off-white/slate surfaces and a desaturated blue accent, plus renaming “Projets sélectionnés” to “Projets & réalisations” (FR) / “Projects & Work” (EN), without restarting the design or changing professional content.

**Decision:**
- Keep the existing editorial architecture, typography, page structure and components. Update only color tokens, the active-filter/footer/skip-link treatments, lightbox/gallery shadow strength and the requested project-section labels.
- Adopt the owner-indicated light palette as the base: paper `#F8FAFC`, alt `#E9EEF4`, ink `#334155`, line `#DCE3EA`, hover/accent desaturated blue. Adjust accent to `#2D738E` and muted to `#5B6B80` so normal text passes WCAG AA on both paper and alt surfaces.
- Replace the large dark navy footer with a light slate footer (`#E9EEF4`, slate text) and soften dark mode to deep slate neutrals. Active project filters use an accent-tinted surface rather than a dark filled pill.
- Rename `selectedWork`/`selectedProjects` to FR “Projets & réalisations” and EN “Projects & Work” across the home section, projects index kicker and CV section heading; align the CV intro sentence and regenerate the two sanitized CV PDFs (ADR-018).
- Support optional localized `{fr, en}` link labels in `LinksBlock` for FR/EN parity; add the owner-supplied COVID-19 dashboard GitHub V2 repository and live Shiny demo as external links and align its status/limitation copy.

**Consequences:**
- No professional project/experience content was rewritten beyond the owner-supplied COVID-19 links and matching deployed-demo status wording; the later COVID-19 gallery addition aligned that entry's approach/stack/limitations with the read-only V2 README and live demo.
- The sanitized CV PDFs were regenerated from the updated `/fr/cv/` and `/en/cv/` pages; both remain allowlisted.
- Component structure, routes, interactions, FR/EN routes and responsive breakpoints are unchanged; the later COVID-19 gallery only adds media entries to the existing gallery system.
- The owner is invited to confirm the palette and naming at final review.

---

## ADR-024 — Add ECG V2 as a non-featured academic project entry

**Status:** IMPLEMENTED (2026-12-30) — owner sign-off on wording, year/contribution and gallery pending

**Context:** The owner supplied the public ECG repository (`https://github.com/Falilou-MFD/projet_ecg`) and its V2 Colab notebook (`https://colab.research.google.com/github/Falilou-MFD/projet_ecg/blob/V2/ecg_projet_complet.ipynb`) on 2026-12-30. The earlier ECG link sat inside Data Lab and referred to the V1 notebook on `master`, whose wrong taxonomy and majority-class collapse were corrected by branch `V2` (commit `cd8dfc0`). V2 provides a full computer-vision research demonstrator with verified artifacts: 928 source files deduplicated to 491 unique images, a leak-free 350/70/71 split, EfficientNetB0 fine-tuning, metrics with bootstrap CIs, calibration, abstention, Grad-CAM, tests, model card/report and versioned model/results.

**Decision:**
- Add **ECG** (`/fr/projects/ecg/`, `/en/projects/ecg/`) as a non-featured academic project entry (`order: 8`, `featured: false`, status `academic` + `prototype`), and remove the ECG link/approach/limitation from Data Lab to avoid duplication. Do not change the featured set, CV pages or sanitized CV PDFs.
- Link to the GitHub **V2** branch and the owner-supplied **Colab notebook**, using localized link labels.
- Publish only V2 verified results from `results/test_metrics.json`: 57.7% accuracy (95% CI [46.5%; 69.0%]), 55.2% balanced accuracy, 0.540 macro-F1, 0.862 macro-AUROC on 71 unique test images; mention the 32×32 logistic-regression baseline (67.6% accuracy) and abstention threshold 0.60 (23/71 accepted, 87.0% accuracy) with their limits. Do not reuse V1 metrics or expected ranges.
- State the dataset source and licence (Khan, Hussain & Malik, 2021; Mendeley Data DOI `10.17632/gwbz3fsgp8.2`; images CC BY 4.0), note that raw images are not versioned, and retain the research-demonstrator / not-a-medical-device notice.
- Add a 6-figure gallery from V2 `results/` (training curves, confusion matrix, ROC curves, calibration, Grad-CAM, prediction with abstention) with FR/EN alt/captions and a provenance note.
- Keep the year omitted (`null`) until owner confirmation; draft contribution wording is based on the public V2 repository and awaits sign-off.

**Consequences:**
- Catalog grew to 11 entries (8 projects) and 35 generated HTML pages (34 localized + root redirect); check/tests enforced 11 entries, 35 pages, 6 galleries and 76 captures at that step.
- Read-only review respected ADR-008: the public repository was not modified; only source-derived result figures were copied into `public/assets/projects/ecg/`.
- ECG V2 copy, six figures, contribution wording and optional homepage/CV featuring remain subject to owner confirmation.

---

## ADR-025 — Add Chatbot-Gouvernement as a non-featured prototype with simulated-demo captures

**Status:** IMPLEMENTED (2026-12-30) — owner sign-off on wording, order/status/year and 20 captures pending

**Context:** The owner asked to add `https://github.com/Falilou-MFD/Chatbot-Gouvernement` as a non-featured project with truthful screenshots, including simulated questions about the Council of Ministers. A read-only audit verified a public FastAPI retrieval-augmented assistant with a 9-PDF / 95-page corpus (eight Council of Ministers communiqués from November 2025 to January 2026 and the public note on the 2026 budget), FAISS + BM25 hybrid search fused by RRF, source citations, out-of-corpus refusal, streaming, a React 19/TypeScript/Vite frontend, Docker/CI and a retrieval evaluation harness (14 reference questions + 3 out-of-domain questions). No online demo, numerical evaluation results or explicit licence is published. Because no Gemini API key was available (`GOOGLE_API_KEY`/`GEMINI_API_KEY` unset), real RAG/LLM output could not be produced for screenshots.

**Decision:**
- Add **Chatbot-Gouvernement** (`/fr/projects/chatbot-gouvernement/`, `/en/projects/chatbot-gouvernement/`) as a non-featured project entry (`order: 9`, `featured: false`, status `prototype`, year `2026`, filters `ai`, `data`, `web`) with a GitHub link only.
- State verified facts only: 9 PDFs / 95 pages, verified stack and pipeline components, 14 reference + 3 out-of-domain questions, pytest tests, Docker/CI; publish no exact test count, no retrieval metric values, no real-LLM output claim, no production-ready claim and no online-demo claim. Note the absence of an explicit licence.
- Add a 20-capture landscape gallery produced by running the built React frontend locally against a simulated demo backend with deterministic SSE answers grounded in the actual PDF text and simulated relevance scores.
- Label every capture explicitly as a demonstration, and state in the entry notice, gallery note, limitations and tests that: there is no Gemini API key, answers/sources are built from the corpus PDFs, relevance scores are simulated, the screenshots are not live Gemini outputs, and the personal project is not affiliated with the Government of Senegal.

**Consequences:**
- Catalog grows to 12 entries (9 projects) and 37 generated HTML pages (36 localized + root redirect); check/tests now enforce 12 entries, 37 pages, 7 galleries and 96 captures, plus explicit simulated-demo provenance guards.
- Read-only review respected ADR-008: the public repository was not modified; only screenshots captured from the local demo run were added to `public/assets/projects/chatbot-gouvernement/`.
- No iframe demo is configured; a real RAG demonstration would require an owner-authorized deployment and/or owner-supplied key/index (ADR-019).
- Entry wording, contribution statement, status/year, 20 captures and simulated-demo disclosure remain subject to owner confirmation.

---

## ADR-026 — Add a local demo capture gallery to Woyofal Xam Xam

**Status:** IMPLEMENTED (2026-12-31) — owner sign-off on gallery note, captions and 14 captures pending

**Context:** The owner asked to capture and add the existing Woyofal Xam Xam project from `https://github.com/Falilou-MFD/Projet_DevOPS_L3`. The project was already a featured entry at `/fr/projects/woyofal-xam-xam/` and `/en/projects/woyofal-xam-xam/`, but had no screenshot gallery. The public default branch is `travail-final` (HEAD `92f367d`, 2026-12-31); its README/AUDIT document an application fix and Docker Compose deployment, while the repository remains an educational prototype with an obsolete historical tariff grid and a rule-based recommendation module, not a trained model. No public online demo exists.

**Decision:**
- Keep the existing entry metadata, copy, link, featured status, status badges, filters and notice unchanged; add a `media` block with `layout: "landscape"` and 14 captures under `public/assets/projects/woyofal-xam-xam/`.
- Produce the captures from a read-only clone executed in an isolated local Docker Compose project (dedicated ports and fresh PostgreSQL database), with synthetic demo accounts (`demo_particulier`, `demo_commercial`, `demo_industriel`) and demo purchase data; do not modify the inspected repository or copy any secret.
- Cover login (desktop and mobile), registration (desktop and mobile), initial simulation, individual results at 50,000 and 17,032 CFA francs, commercial and industrial tariff results, insufficient-amount validation, purchase history and the three profile-based recommendations, all with localized alt text and captions.
- State in the gallery note and captions that captures come from a local Docker Compose demo database with synthetic accounts and the historical obsolete tariff grid; display only demo amounts/purchases/recommendations and retain the non-affiliation notice with SENELEC.

**Consequences:**
- Catalog counts remain 12 entries and 37 HTML pages; galleries grow from 7 galleries / 96 captures to 8 galleries / 110 captures, with 16 FR/EN gallery pages.
- No entry copy, CV content or sanitized CV PDF needs to change because the project was already featured; the gallery and provenance note await owner sign-off.
- Read-only review respected ADR-008: temporary clone, local containers, demo database and capture scripts remain outside the portfolio repository; only the 14 captures were added.

---

## ADR-027 — Enrich Data Lab with verified project cards, eight Colab notebooks and labelled notebook/demo captures

**Status:** IMPLEMENTED (2026-12-31) — owner sign-off on cards, notebooks, links, results/limits and 10 captures pending

**Context:** The owner asked to enrich the existing featured Data Lab entry with the six public GitHub repositories (`facebook_live_sellers`, `ML_diabetes`, `Clustering_Wheat_seeds`, `PCA_raisin`, `Students-Performance`, `ML_car_telephone`) and the four existing Hugging Face Spaces (`ClusterApp`, `Student_Performance`, `Etat-voiture`, `selling-price-prediction`), to provide a Google Colab notebook and link for each workflow, to add public Gradio links where possible, and to add truthfully labelled screenshots. All six repositories were cloned and inspected read-only in a temporary folder; no repository, Space, model, dataset or profile was modified (ADR-008). No Hugging Face write credentials, CLI or token were available, and existing Spaces could not be modified under ADR-008.

**Verified findings:**
- The six repositories contain source notebooks, data and, for `facebook_live_sellers`, serialized model artifacts; none contains a LICENSE file. Dataset provenance is documented in the notebooks for `PCA_raisin` (UCI dataset 850) and partly by the owner (instructor, Kaggle or generated; no licence); licences are not documented in the repositories.
- `ClusterApp` was verified working online: clicking CLUSTERING with default K=6 on the public Space displayed silhouette 0.7141. Its README declares no licence.
- `Student_Performance` and `Etat-voiture` load but returned `Erreur` on valid form submission; source inspection indicates missing `numpy` imports in both and a missing return in `Etat-voiture` `Pred_func`. Their READMEs declare Apache-2.0.
- `selling-price-prediction` was `SLEEPING`; its direct URL returned 403 and the restart page reported the free CPU quota limit was reached. Its README declares Apache-2.0. It could not be woken without pausing another Space and was not modified.
- Verified source notebook outputs: Facebook 7,050 rows × 16 columns → 10 features, PCA 53.81 %, KMeans k=7 silhouette 0.55 (0.58 in the commented variant; random init not fixed); ML_diabetes 520 rows, 80/10/10 split, KNN 0.8846, logistic regression 0.9231, SVM RBF 1.0000 accuracy/F1 micro on 52 validation examples, with encoding/scaling fitted before splitting; wheat 199 rows, PCA 99.3 %, no scaling, k=3 silhouette 0.47 and k=6 0.38 (0.48/0.39 with fixed seed 42), `Gradipp.txt` generic undeployed Gradio script; raisin 900 rows, L2 row-wise normalization, PCA 2 components 99.88 % variance; students 10,000 rows, validation R² 0.9892 for linear/Ridge/Lasso and 0.9879 for random forest/XGBoost; car price 5,861 rows, median outlier replacement, validation R² 0.7967 for random forest (0.7893 with seed 42 in the adapted notebook) and 0.5796 for linear/Ridge/Lasso; car condition 5,507 rows → 5,341 after IQR k=3 filtering, validation XGBoost accuracy 0.8652/F1 Venant class 0.8741 in the source (0.8633/0.8730 in the adapted notebook); phone condition 3,253 rows → 2,176 after IQR filtering, 1,056 duplicate rows detected but not removed, validation SVM accuracy/F1 micro 0.8349 (KNN 0.8303, logistic regression 0.7110).

**Decision:**
- Add an optional `labs` array to the Data Lab entry and a `ProjectLabs` component rendering one experiment card per workflow (eight cards, even when two workflows share `Students-Performance` or `ML_car_telephone`) with localized task, method, result, note and links; extend `scripts/check.mjs` and unit/functional tests to validate lab fields, HTTPS links, FR/EN parity and provenance.
- Add eight self-contained Colab-ready notebooks under `notebooks/data-lab/` (`facebook-live-sellers.ipynb`, `ml-diabetes.ipynb`, `clustering-wheat-seeds.ipynb`, `pca-raisin.ipynb`, `students-performance.ipynb`, `car-price-prediction.ipynb`, `car-condition-classification.ipynb`, `phone-condition-classification.ipynb`). Each clones its source repository read-only into a temporary `/content` or working directory, installs `openpyxl`/`xgboost` only if missing, reproduces the main workflow, and documents source results and explicit limits. Link them via `https://colab.research.google.com/github/Falilou-MFD/portfolio/blob/staging/notebooks/data-lab/<file>.ipynb`.
- Link each of the six GitHub repositories, the eight Colab notebooks and the four existing Hugging Face Spaces, with per-link status notes: ClusterApp working during verification; Student_Performance and Etat-voiture error on prediction; selling-price-prediction sleeping under free CPU quota. Publish no fake public Gradio URL and no new Space.
- Add a 10-capture Data Lab gallery (`public/assets/projects/data-lab/`): one live public ClusterApp capture and nine source-notebook graphical outputs, labelled with `sortie du notebook source` / `source notebook output` and a gallery provenance note stating read-only inspection and no modification of repositories or Spaces.
- Publish only verified results and limits, citing the source notebooks and, where stated, the reproducible reference run with fixed seeds; state the absence of repository licences, potential preprocessing leakage, small validation sets, non-medical-device status for health-related work and the non-working/ dormant Spaces. Do not claim broken Spaces are working demos. Keep Data Lab featured, keep the existing featured set, and make no CV content/PDF changes.

**Consequences:**
- Catalog counts remain 12 entries and 37 HTML pages; galleries grow from 8 galleries / 110 captures to 9 galleries / 120 captures, with 18 FR/EN gallery pages. Automated tests grow to 23.
- All eight notebooks were executed successfully in a temporary folder outside the repository during verification; source repositories were cloned read-only and remain unchanged.
- Public app availability remains limited to the existing Spaces: ClusterApp works; the other three are documented as error/sleeping during verification. Fixing or creating Spaces would require owner authorization and write access, and would be a separate change respecting ADR-008.
- The `staging` branch in Colab URLs must remain available or the links must be updated if the notebooks are merged to another branch or the branch is deleted.
- Data Lab cards, notebooks, Space links/status notes, results/limits and the 10 captures remain subject to owner sign-off before content freeze.
