# PROJECT STATUS — Portfolio implementation

| Field | Value |
|---|---|
| Document status | **Implemented v0.9 — owner review and deployment pending** |
| Last updated | 2026-12-31 |
| Phase | Static site + nine project media galleries (120 captures) + Data Lab enrichment, ECG V2 and Chatbot-Gouvernement entries implemented, verified and ready for owner review |
| Frontend | **Implemented** — React 19 SSR → 37 static HTML pages |
| Content freeze | **Not reached** — final owner sign-off pending |
| Deployment | **Staging test on Netlify** (owner-managed); Vercel selected for final hosting; production deployment and domain not yet authorized |
| Stop condition | Owner approves the site and explicitly authorizes deployment |

---

## 1. Current summary

| Metric | Value |
|---|---|
| Curated entries | 12 (9 projects, 1 research focus, 2 professional experiences) |
| Languages | FR + EN, one content record per entry |
| Generated HTML pages | 37 (18 localized pages per language + 1 root redirect) |
| Featured projects | 3 (SangConnect, Woyofal Xam Xam, Data Lab) |
| Project galleries | 9 (120 captures: Woyofal Xam Xam 14, Chatbot-Gouvernement 20, COVID-19 14, Data Lab 10, ECG 6, SangConnect 15, Hifz 12, Pass'Tranquille 14, TAM 15) |
| Configured live demo iframes | 0 — click-to-load embed support implemented, no public deployment authorized; COVID-19 dashboard has an outbound Shiny demo link; ECG links to GitHub V2 and its Colab notebook; Chatbot-Gouvernement links only to its GitHub repository (no online demo); Data Lab links to six GitHub repositories, eight Colab notebooks and four existing Hugging Face Spaces with verification status notes |
| Professional experiences | 2 (anonymized Mar–Dec 2026; SAR Aug 2025) |
| Public CV PDFs | 2 sanitized PDFs (FR/EN), regenerated after the project-section label alignment; unchanged by the non-featured ECG and Chatbot-Gouvernement entries, the Woyofal Xam Xam gallery and the Data Lab enrichment |
| Automated tests | **Passing** — 23 unit/integration/functional + preview 1/1 + load |
| Build check | **Passing** — 12 entries, 37 pages, FR/EN parity, links, media, lab cards and leaks valid |
| Lighthouse | Previous 100/100/100 baseline on FR home and FR CV (before media additions); not rerun after media/new entries |
| Responsive overflow | None on 36 FR/EN HTML pages at 320/390/768/1440 px (144 combinations, 0 overflow); all 18 FR/EN gallery pages covered |
| Deployment | Netlify staging test; Vercel final target (ADR-020 proposed) |

---

## 2. Completed work

### Content and governance

- Audited public GitHub and Hugging Face profiles; documented evidence and security findings.
- Consolidated owner answers from `MISSING_INFORMATION.md` into `content/site.mjs`.
- Preserved the curated entries and added ECG as a non-featured academic project entry from the owner-supplied public GitHub V2 branch and Colab notebook (ADR-024), then Chatbot-Gouvernement as a non-featured prototype from its public GitHub repository with 20 simulated-demo captures (ADR-025); `Sante_Front` and `projet_fin` remain optional.
- Applied ADR-003 (no fabricated metrics), ADR-004 (2026 confidentiality), ADR-008 (no repository changes), ADR-015 (two experiences), ADR-021 (screenshot galleries), ADR-022 (new entries), ADR-024 (ECG V2 entry), ADR-025 (Chatbot-Gouvernement entry), ADR-026 (Woyofal Xam Xam local demo gallery) and ADR-027 (Data Lab enrichment).
- Enriched Data Lab after a read-only audit of six public GitHub repositories (`facebook_live_sellers`, `ML_diabetes`, `Clustering_Wheat_seeds`, `PCA_raisin`, `Students-Performance`, `ML_car_telephone`) and live verification of four existing Hugging Face Spaces: added eight workflow cards (one card per workflow, including when two workflows share a repository) with task/method/result/limitations, eight Google Colab notebooks under `notebooks/data-lab/` (executed successfully in a temporary folder), GitHub/Colab/Space links with per-Space verification notes (ClusterApp working; Student_Performance and Etat-voiture error on prediction; selling-price-prediction sleeping under free CPU quota) and a 10-capture gallery (one public ClusterApp capture and nine labelled source-notebook outputs). No repository or Space was modified; no new Space was published; no fake Gradio link was added.
- Added the Chatbot-Gouvernement entry after a read-only audit of `https://github.com/Falilou-MFD/Chatbot-Gouvernement` (branch `main`, HEAD `d3fcd6c`): verified FastAPI RAG backend (PyMuPDF ingestion, FAISS + BM25 fused by RRF, Gemini 2.5 Flash generation, SSE streaming, multi-turn history), React 19/TypeScript/Vite frontend, 9-PDF / 95-page corpus (8 Council of Ministers communiqués from Nov 2025–Jan 2026 + 2026 budget note), evaluation harness with 14 reference + 3 out-of-domain questions, Docker/CI, no online demo, no numerical retrieval results and no declared licence. Because no Gemini API key was available, the 20 captures were produced from the built React frontend against a local simulated demo backend with answers/sources grounded in the PDF text and simulated relevance scores, explicitly labelled as demonstrations; no real RAG/LLM output is claimed.
- Captured the Woyofal Xam Xam existing featured project from a read-only clone of `https://github.com/Falilou-MFD/Projet_DevOPS_L3` (default branch `travail-final`, HEAD `92f367d`, 2026-12-31): ran an isolated local Docker Compose stack (dedicated ports, fresh PostgreSQL volume, temporary local secrets) with synthetic demo accounts and demo purchases. Added a 14-capture gallery covering login/register desktop + mobile, simulation, individual/commercial/industrial tariffs, validation, history and recommendations; the gallery note states local demo provenance, historical obsolete tariff grid, demo data and non-affiliation with SENELEC. Existing Woyofal copy, stack, limitations, link and notice were retained; no public repository was modified.
- Added the ECG V2 entry from a read-only review of branch `V2` (commit `cd8dfc0`): verified test metrics from `results/test_metrics.json` (71 unique test images, accuracy 57.7%, balanced accuracy 55.2%, macro-F1 0.540, macro-AUROC 0.862), dataset provenance (Khan, Hussain & Malik 2021, CC BY 4.0), model/results artifacts, limits and baselines; added six result figures with attribution and removed ECG from the Data Lab entry to avoid duplication.
- Owner supplied the ECG V2 Colab notebook link (`https://colab.research.google.com/github/Falilou-MFD/projet_ecg/blob/V2/ecg_projet_complet.ipynb`) on 2026-12-30; the entry links to it and to the V2 GitHub branch.
- Updated Hifz to the current public MVP scope (library, reading, guided sessions, evaluation, tracking; audio/sync/group modes absent; local web build cannot save passages).
- Changed the SangConnect link to `https://github.com/Falilou-MFD/SangConnect_bis`.
- Added the owner-supplied public COVID-19 dashboard GitHub V2 repository (`Covid_dashboard`) and live Shiny demo link; updated matching deployed-demo wording, reviewed the V2 README/app in read-only mode and aligned the entry's approach/stack/limitations with the live demo.
- Renamed the project section to FR “Projets & réalisations” / EN “Projects & Work” across home, projects index kicker and CV, and aligned the CV intro.
- Named SAR only for the confirmed one-month August 2025 BI/Oil & Gas immersion, Power BI / SAP Analytics Cloud discovery and comparative study.
- Kept the March–December 2026 experience anonymized: no organization, client, project, data, identifier, screenshot, code or architecture.
- Kept the research page as interests and future directions, with no publication or expertise claim.
- Kept the contact channel to direct email, a `mailto:` form and public profiles.

### Implementation

- React 19 SSR (`renderToStaticMarkup`) generates every route; no client router.
- `src/components.mjs` implements header, footer, home, project index, experience index, research page, about page, contact page, entry pages, project media/galleries, optional click-to-load demo frame, CV page and root redirect.
- `public/assets/styles.css` implements the editorial design system from `design/design-spec.html`, softened per owner UX feedback (ADR-023): off-white/slate paper/alt/ink/muted/line palette, desaturated blue accent, numbered sections, editorial bands, flat panels, light slate footer, responsive breakpoints and print rules. Dark mode uses deep slate neutrals.
- Dark mode follows system preference or a stored choice; `aria-pressed` is kept correct.
- Project filters exclude the research entry and expose an empty state.
- Screenshot galleries in `public/assets/projects/` render after the entry header, with localized captions/alt, provenance notes, thumbnails, arrows, counter and native `<dialog>` lightbox; no-JS falls back to the first image/caption. The nine galleries now contain 120 captures with FR/EN captions and truthful provenance/data notes: 14 local Docker Compose demo captures for Woyofal Xam Xam (demo PostgreSQL database, synthetic accounts, obsolete historical tariff grid, non-affiliation), 20 local Chatbot-Gouvernement captures against a simulated demo backend without Gemini API key (answers/sources from the 9 corpus PDFs, simulated relevance scores), 14 live public Shiny demo captures for COVID-19, 10 Data Lab captures (public ClusterApp demo and source-notebook graphical outputs with read-only provenance note), 6 result figures from the ECG V2 repository (test set of 71 unique images, CC BY 4.0 source dataset), and 56 local captures across SangConnect, Hifz, Pass'Tranquille and TAM.
- Data Lab renders eight workflow cards (one per workflow) via `ProjectLabs` (localized task, method, result, note and links) and links eight Colab notebooks hosted in `notebooks/data-lab/`; `scripts/check.mjs` validates lab keys, FR/EN text, HTTPS links, link notes and non-empty lab lists.
- Optional `entry.demo` support renders a localized click-to-load iframe (`sandbox`, HTTPS validation); no demo URL is configured.
- `public/assets/app.js` adds theme persistence, filters, gallery switching/lightbox, click-to-load demo, mailto composition and CV print.
- Contact form composes a `mailto:` URL without a backend.
- `/fr/cv/` and `/en/cv/` provide a printable online CV and a download link to a sanitized PDF. The original PDFs remain private in `CV/`.
- `public/assets/cv/` contains only the two allowlisted sanitized PDFs, generated from the CV pages with Chromium print-to-PDF; both were regenerated after the section-label alignment.
- `scripts/check.mjs` verifies parity, local links, headings, alternates, sensitive strings and the public PDF allowlist.
- `scripts/check.mjs` additionally validates 12 entries, 37 pages, media layout/notes/items, localized captions/alts, asset existence, localized link labels, Data Lab lab cards/links and HTTPS demo URLs.
- README, architecture, design system, decision log and status documentation updated to the implemented state.

---

## 3. Entry readiness

Readiness now means “ready for final owner review”, not “technically blocked”.

| # | Entry | Type | Evidence | FR | EN | State |
|---|---|---|---|---|---|---|
| 1 | SangConnect | Collective / academic | Public repo + owner-confirmed award | Ready | Ready | Conditional: final copy on team contribution; link updated to `SangConnect_bis`; 15-capture local demo gallery |
| 2 | Woyofal Xam Xam | Academic prototype | Public repo + owner answers + local Docker Compose run | Ready | Ready | Conditional: non-affiliation disclaimer retained; 14-capture local demo gallery and provenance note pending owner sign-off |
| 3 | Data Lab | Personal / academic | Six GitHub repos + four existing Hugging Face Spaces + eight Colab notebooks + source-notebook/live demo captures | Ready | Ready | Conditional: verified results/limits, licence absence, non-working Space notes and 10-capture gallery pending owner sign-off (ADR-027) |
| 4 | COVID-19 dashboard | Academic | Owner-stated + public GitHub V2 repository + live Shiny demo | Ready | Ready | Conditional: individual L1 scope retained; external demo link added; 14-capture public Shiny demo gallery and V2 stack/approach aligned |
| 5 | Hifz | Personal | Public repo + local web build | Ready | Ready | Updated MVP copy and 12-capture portrait gallery pending owner sign-off |
| 6 | Pass'Tranquille | Academic / course prototype | Public repo + owner answer (“Course, generated while observing”) | Draft | Draft | Non-featured; contribution/status wording and 14 local demo captures (OSM basemap) pending owner sign-off |
| 7 | TAM — Touba Assistance Médicale | Personal prototype in progress | Public repo + local demo run | Draft | Draft | Non-featured; association naming/scope, role and 15 synthetic demo captures pending owner sign-off |
| 8 | ECG image classification | Academic / research demonstrator | Public GitHub V2 branch + executed Colab notebook + verified results | Ready | Ready | Non-featured; V2 copy, 6 result figures, 57.7% accuracy and explicit limits; owner sign-off, year and contribution wording pending |
| 9 | Chatbot-Gouvernement | Personal prototype | Public GitHub repo + local simulated-demo captures | Ready | Ready | Non-featured; verified 9-PDF/95-page corpus and stack; 20 captures clearly labelled as simulated demo without Gemini key; no online demo, metrics or licence; owner sign-off pending |
| 10 | Data & Reporting experience | Professional, confidential | Owner-stated | Ready | Ready | Conditional: strict anonymization notice |
| 11 | SAR — Business Intelligence | Professional | Owner-stated | Ready | Ready | Conditional: one-month discovery scope only |
| 12 | Research interests | Positioning | None (no publications) | Ready | Ready | Conditional: construction/maintenance notice retained |

---

## 4. Security status

| Check | Result |
|---|---|
| “ModelSis” in generated site | Not found |
| “DGID” in generated site | Not found |
| Personal phone / `+221` in generated site | Not found |
| Original CV PDFs in `dist/` | None |
| Public CV PDFs in `dist/` | Only the two allowlisted sanitized PDFs |
| CV/download links to original PDFs | None; both links target sanitized PDFs |
| Confidential 2026 organization/project identifiers | None |
| Public repository modifications | None (temporary clones only; never pushed); no existing Hugging Face Space modified; no new Space published |
| Third-party logos | None |
| Project screenshot provenance | Labelled per gallery: local Docker Compose run with demo PostgreSQL database, synthetic accounts, demo purchases and historical obsolete tariff grid, non-affiliated with SENELEC (Woyofal Xam Xam); live public Shiny demo with historical project dataset ending 12/06/2022 (COVID-19); public Hugging Face ClusterApp demo and graphical outputs from read-only source notebooks, repositories/Spaces not modified (Data Lab); V2 repository result figures on 71 unique test images, source dataset Khan, Hussain & Malik 2021 CC BY 4.0, raw images not versioned (ECG); local React interface with simulated demo backend and no Gemini API key, answers/sources from 9 corpus PDFs and simulated relevance scores (Chatbot-Gouvernement); local app/synthetic demo data (SangConnect, TAM); local experimental Flutter web build with bundled corpus and no passage persistence (Hifz); local app with demo dataset 2026.12-demo.1, unofficial network and OpenStreetMap basemap (Pass'Tranquille) |
| Configured live demo iframes | None; no public app deployment authorized |
| Credentials from TAM repo `.env` or SangConnect test-account file | Not copied into site/docs; flagged for owner hygiene |

---

## 5. Verification evidence

| Check | Command / method | Result |
|---|---|---|
| Build | `npm run build` | 37 pages generated |
| Content/link check | `npm run check` | OK — 12 entries, 37 pages, parity, links, media and leak checks valid |
| Test suite | `npm run test` | 23/23 passing |
| Preview build | `npm run test:preview` | `noindex` added in preview, absent in production (1/1 passing) |
| Load test | `npm run test:load` | 9,021 requests in 10.01 s, 0 failures; 900.84 rps, p95 46.45 ms (latest `test:all` run) |
| Accessibility | Lighthouse, FR home/CV (previous baseline) | 100/100/100 accessibility, best practices, SEO — not rerun after media additions |
| Responsive overflow | Playwright viewport sweep at 320/390/768/1440 px | No horizontal overflow on 36 FR/EN pages x 4 widths (144 combinations); no failed HTTP responses |
| Galleries | Playwright + DOM/unit tests | 9 galleries / 120 captures; all 18 FR/EN gallery pages checked at 320/390/768/1440 px: exact slide/thumb counts, first image loaded, localized note/alt, thumbnail and arrow switching, single visible slide, lightbox open/next/Escape verified; no failed requests |
| Data Lab enrichment | Read-only GitHub clones + live HF Space browser checks + 8 notebook executions in temp + tests/Playwright | Six repositories and four Spaces inspected read-only; eight Colab notebooks executed successfully outside the repo (with openpyxl/xgboost installed locally); source metrics/limits and seed-42 reference values recorded; ClusterApp capture verified (silhouette 0.7141, K=6); Student_Performance and Etat-voiture error-on-prediction and selling-price-prediction sleeping/quota notes documented; 10 captures validated in FR/EN gallery; no repository or Space modified |
| Woyofal Xam Xam gallery | Read-only GitHub clone (`travail-final`, HEAD `92f367d`) + isolated local Docker Compose stack + Playwright + unit test | 14 demo captures validated in FR/EN gallery (local Docker Compose provenance, demo DB, synthetic accounts, obsolete tariff grid, non-affiliation); unit guard checks media note, exact 14 items and key captures; FR/EN project page inspected at desktop with 14 slides/thumbs, single GitHub link and simulator notice; no repository changes |
| ECG V2 | Read-only GitHub inspection (commit `cd8dfc0`) + tests + Playwright | Verified `results/test_metrics.json`, split/dedup counts, model card, report and 6 result figures; entry reports 57.7% accuracy, 0.540 macro-F1, 0.862 macro-AUROC, limits and CC BY 4.0 attribution; GitHub V2 and Colab links verified; no V1 metrics or wrong taxonomy in output |
| Chatbot-Gouvernement | Read-only GitHub audit (branch `main`, HEAD `d3fcd6c`) + local frontend build + simulated demo backend + tests + Playwright | Verified 9 PDFs / 95 pages, FastAPI/FAISS/BM25/RRF/React facts, 14 reference + 3 out-of-domain questions, no online demo, no numerical retrieval results, no declared licence; 20 local captures explicitly labelled simulated demo without Gemini API key (answers/sources from corpus PDFs, simulated relevance scores); unit guard checks notice, gallery note and all captions; no real-LLM-output claim |
| Filters | Browser interaction | 9 project cards; `all` 9, `academic` 5, `health` 4, `data` 6, `web` 4, `mobile` 1, `ai` 3 (Data Lab + ECG + Chatbot-Gouvernement) |
| Theme | Browser interaction | Light/dark toggle, storage and `aria-pressed` verified; gallery dark-mode surface checked |
| CV print | Browser interaction with `window.print` stub | Handler fired |
| CV PDFs | Chromium print-to-PDF from `/fr/cv/` and `/en/cv/` | Regenerated 2026-12-29 after section-label alignment; 3 A4 pages each; download links present |
| PDF text audit | `pdftotext` + sensitive-string scan | 0 sensitive hits in both PDFs |
| Palette / naming verification | Token contrast checks + Playwright computed-style and label sweep + browser capture review | Soft slate palette tokens active in light/dark; footer light in light mode; active filter accent-tinted; labels FR “Projets & réalisations” / EN “Projects & Work” across home/projects/CV; old labels absent from all 36 localized pages; COVID FR/EN links rendered; new Chatbot-Gouvernement and Woyofal Xam Xam pages and galleries checked at desktop |
| Contact form | DOM inspection | `mailto:` action, four required fields, email present |
| FR/EN alternates | DOM inspection | `hreflang` fr/en/x-default present |

---

## 6. Decision snapshot

| ADR | Subject | Status |
|---|---|---|
| ADR-001 | Content before implementation | SUPERSEDED by owner authorization to implement |
| ADR-002 | Bilingual FR/EN, single source | Implemented |
| ADR-003 | No fabricated metrics or results | Implemented hard rule |
| ADR-004 | Confidential professional experience | Implemented |
| ADR-005 | Verified technologies only | Implemented |
| ADR-006 | Curated list, not exhaustive repos | Implemented |
| ADR-007 | Explicit status taxonomy | Implemented |
| ADR-008 | No repository modification | ACCEPTED — respected |
| ADR-009 | Media requires explicit approval | Implemented; extended by ADR-021 galleries |
| ADR-010 | French as canonical source | Implemented |
| ADR-011 | Frontend stack | ACCEPTED — React 19 SSR static output |
| ADR-012 | Visual identity | ACCEPTED — editorial system from design references |
| ADR-013 | Unverifiable project claims | Implemented |
| ADR-014 | Expected vs measured results | Implemented |
| ADR-015 | Two professional experiences | ACCEPTED — implemented |
| ADR-016 | Withhold original CV PDFs | ACCEPTED — implemented; public artifacts governed by ADR-018 |
| ADR-017 | No client-side router | ACCEPTED — implemented |
| ADR-018 | Sanitized downloadable CV PDFs | ACCEPTED — implemented |
| ADR-019 | Interactive project demos without source exposure | IMPLEMENTED mechanism (click-to-load iframe); no demo URL configured, per-project scope pending |
| ADR-020 | Final deployment target: Vercel | PROPOSED — Netlify staging remains temporary |
| ADR-021 | Project screenshot galleries with data provenance | IMPLEMENTED — nine galleries / 120 captures; owner review pending |
| ADR-022 | Add Pass'Tranquille/TAM non-featured; update Hifz | IMPLEMENTED — owner sign-off on wording pending |
| ADR-023 | Soften palette; rename project section; localize links | IMPLEMENTED — owner confirmation pending |
| ADR-024 | Add ECG V2 academic project entry with result gallery | IMPLEMENTED — owner sign-off pending |
| ADR-025 | Add Chatbot-Gouvernement non-featured entry with simulated-demo gallery | IMPLEMENTED — owner sign-off pending |
| ADR-026 | Add Woyofal Xam Xam local demo capture gallery | IMPLEMENTED — owner sign-off on gallery note/captions/14 captures pending |
| ADR-027 | Enrich Data Lab with verified cards, eight Colab notebooks and 10 labelled captures | IMPLEMENTED — owner sign-off on cards/notebooks/Space status notes/results-limits/10 captures pending |

---

## 7. Remaining owner decisions

1. Final FR/EN copy review and content freeze.
2. Final sign-off on the anonymized 2026 experience wording and the generic tool list.
3. Final sign-off on the Pass'Tranquille contribution/status wording, TAM ownership/association naming/scope/role, and updated Hifz copy (ADR-022).
4. Approval of the nine screenshot galleries/captions/notes (ADR-021/024/025/026/027), including the 14 Woyofal Xam Xam local demo captures and provenance note, the COVID-19 Shiny demo captures, the 6 ECG V2 figures, the 20 Chatbot-Gouvernement simulated-demo captures, the 10 Data Lab captures and aligned V2/copy notices.
5. Final approval of the online CV pages and the two sanitized PDFs.
6. Reviewer feedback from the protected Netlify staging deployment.
7. **Vercel selected for final hosting** (ADR-020); domain and final deployment authorization still pending.
8. Interactive project demos (ADR-019): confirm whether any project gets an authorized public app URL or synthetic self-hosted demo; none is configured now.
9. Confirm ECG V2 entry details: year (currently omitted), solo contribution wording, non-featured status, six result figures, and GitHub V2/Colab links; decide whether to feature ECG on the homepage/CV.
10. Confirm Chatbot-Gouvernement entry details: title, order, `prototype` status, year 2026, contribution wording, GitHub-only link, non-featured status and 20 simulated-demo captures; decide whether to feature it on the homepage/CV. Real RAG output would require an owner-supplied Gemini key/index or an authorized demo deployment.
11. Confirm Data Lab enrichment (ADR-027): eight workflow cards (one per workflow), eight Colab notebooks/links on branch `staging`, GitHub/Colab/Hugging Face Space links and status notes, published source results/limits, and 10-capture gallery; confirm whether to keep Colab links on `staging` or update them after any merge/branch change.
12. Whether to add optional projects later (`Sante_Front`, `projet_fin`).
13. Whether to keep the construction/maintenance notice on the research page.

---

## 8. Change log

| Date | Change |
|---|---|
| 2026-12-07 | Initial documentation; GitHub/HF audit; seven-entry catalog, then SAR added as eighth entry |
| 2026-12-07 | Content source, React SSR generator, preview server and check script created |
| 2026-12-08 | Editorial UI implemented from design references; dark mode, filters, CV page, responsive and accessibility verification completed |
| 2026-12-08 | Original CV PDFs removed from `public/`; documentation aligned with implementation |
| 2026-12-13 | Sanitized FR/EN CV PDFs generated from the online CV, allowlisted in the check script and `.gitignore`; EN experience periods localized |
| 2026-12-15 | Removed CV generation date and sanitization note from downloadable PDFs; added unit/integration/functional/preview/load tests and staging `noindex` support; removed all rendered "Mis à jour le/Updated" dates while keeping Dakar location |
| 2026-12-15 | Added `netlify.toml` staging previews and pushed branch `staging`; recorded ADR-019 for interactive demos and ADR-020 for final Vercel hosting |
| 2026-12-26 | Unignored and versioned `markdown/` for PC migration; redacted the confidential project-domain hint in ADR-016 |
| 2026-12-29 | Added project media system (galleries, lightbox, optional click-to-load demo iframe); added 16 real captures for SangConnect, Hifz, Pass'Tranquille and TAM; added Pass'Tranquille/TAM non-featured entries; updated Hifz copy and SangConnect link; check/tests extended to 10 entries/33 pages/18 tests; ADR-021/022 recorded; owner sign-off pending |
| 2026-12-29 | Expanded the four galleries to 56 locally captured screenshots (SangConnect 15, Hifz 12, Pass'Tranquille 14 with verified OpenStreetMap basemap, TAM 15) with FR/EN alt text, captions and demo/synthetic-data provenance notes; unit tests now assert exact galleries/counts; owner review/sign-off pending |
| 2026-12-29 | Applied owner UX feedback (ADR-023): softened palette to off-white/slate with desaturated blue accent, converted footer to light slate, softened dark mode and shadows; renamed section to FR “Projets & réalisations” / EN “Projects & Work” across home/projects/CV; regenerated sanitized CV PDFs; added owner-supplied COVID-19 GitHub V2 + Shiny demo links with localized label; added palette contrast/naming verification; owner confirmation pending |
| 2026-12-29 | Populated the COVID-19 dashboard gallery with 14 captures from the live public Shiny demo (historical project dataset ending 12/06/2022), aligned the entry's V2 approach/stack/limitations with the read-only V2 README/app, and updated counts to 5 galleries / 70 captures; owner review pending |
| 2026-12-30 | Added ECG as a non-featured academic project entry (ADR-024) from the owner-supplied public GitHub V2 branch/Colab notebook; verified V2 results (57.7% accuracy, macro-F1 0.540, macro-AUROC 0.862 on 71 unique test images), dataset attribution, limits and six result figures; removed ECG from Data Lab; updated counts to 11 entries / 35 pages / 6 galleries / 76 captures and 20 tests; owner sign-off pending |
| 2026-12-30 | Added Chatbot-Gouvernement as a non-featured prototype (ADR-025) from its public GitHub repository (9 PDFs / 95 pages, FastAPI/FAISS/BM25/RRF/React, no online demo, no numerical retrieval results, no declared licence); added 20 captures explicitly labelled as local simulated-demo runs without Gemini API key (answers/sources from corpus PDFs, simulated relevance scores); updated counts to 12 entries / 37 pages / 7 galleries / 96 captures and 21 tests; owner sign-off pending |
| 2026-12-31 | Captured and added a 14-capture local Docker Compose demo gallery to existing featured Woyofal Xam Xam entry (ADR-026) from read-only `Projet_DevOPS_L3` branch `travail-final` HEAD `92f367d` with synthetic accounts, fresh demo PostgreSQL DB and obsolete historical tariff grid; added FR/EN alt/captions/provenance/non-affiliation note; preserved existing entry copy, links and CV PDFs; updated counts to 8 galleries / 110 captures (16 gallery pages) and 22 tests; owner sign-off pending |
| 2026-12-31 | Enriched Data Lab (ADR-027) from read-only inspection of six GitHub repos with eight workflow cards (one card per workflow; initially six combined cards split at owner request), eight Colab notebooks under `notebooks/data-lab/` (all executed locally in temp), links to six GitHub repos/eight notebooks/four existing HF Spaces with verification status notes (ClusterApp working; Student_Performance and Etat-voiture error; selling-price-prediction sleeping/quota), verified results/limits and 10-capture gallery; added lab card component/styles/check/tests; no repo/Space modified and no new Space; CV PDFs unchanged; updated counts to 9 galleries / 120 captures (18 gallery pages) and 23 tests; owner sign-off pending |
