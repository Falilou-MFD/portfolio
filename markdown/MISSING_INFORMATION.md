# MISSING INFORMATION — Consolidated TODOs and Blocking Questions

| Field | Value |
|---|---|
| Status | **Owner answers integrated — final review and deployment approval pending** |
| Last updated | 2026-12-31 (v0.9 - Data Lab enrichment; previous: Woyofal Xam Xam local demo gallery, media galleries, softened palette, ECG V2 and Chatbot-Gouvernement entries) |
| Priority key | **P0** = blocks publication · **P1** = required before launch · **P2** = improvement |

> Implementation note: the answers used by the site are now in `content/site.mjs`. For the CV, the owner asked for both languages; the original PDFs remain withheld per ADR-016, and two sanitized downloadable PDFs are generated from `/fr/cv/` and `/en/cv/` under ADR-018. Project screenshot galleries and optional click-to-load demo support were added on 2026-12-29 (ADR-019/021), then expanded to 70 captures (COVID-19 14, SangConnect 15, Hifz 12, Pass'Tranquille 14, TAM 15); the COVID-19 gallery comes from the live public Shiny demo with the historical project dataset ending 12/06/2022, and the V2 README/app were reviewed read-only. On 2026-12-30 the owner supplied the public ECG V2 branch and Colab notebook; ECG was added as a non-featured academic entry (ADR-024) with 6 verified V2 result figures. The owner also requested adding `Chatbot-Gouvernement` as a non-featured project with truthful screenshots; it was added (ADR-025) with 20 captures from a local React interface running against a simulated demo backend (no Gemini API key: answers/sources built from the 9 corpus PDFs, relevance scores simulated). On 2026-12-31 the owner asked to capture and add `Projet_DevOPS_L3` (Woyofal Xam Xam); because the project was already featured, a 14-capture local Docker Compose demo gallery (demo PostgreSQL database, synthetic accounts, obsolete historical tariff grid and non-affiliation note) was added (ADR-026), bringing the site to 8 galleries / 110 captures. On 2026-12-31 Data Lab was enriched (ADR-027) after read-only inspection of six GitHub repositories and live verification of four existing Hugging Face Spaces: eight workflow cards (one per workflow), eight Colab notebooks under `notebooks/data-lab/`, GitHub/Colab/Space links with verification notes (ClusterApp working; Student_Performance and Etat-voiture error on prediction; selling-price-prediction sleeping under free CPU quota), verified results/limits and a 10-capture gallery. The site now has 12 entries, 37 pages, 9 galleries / 120 captures and 23 tests. New entries Pass'Tranquille, TAM, Hifz scope, ECG V2, Chatbot-Gouvernement, the Woyofal gallery and the Data Lab enrichment await final owner sign-off (ADR-022/024/025/026/027).

---

## 1. How to use this file

- Answer inline in the "Owner response" column, or reply in the review thread.
- An unanswered P0 item means the related project is **not publishable**.
- If an item cannot be answered, the corresponding sentence must be removed from the catalog.
- No answer should include confidential employer, client, or internal project names.

---

## 2. Resolved by the owner update (2026-12-07)

These points are no longer open; they are recorded here for traceability.

| Previous gap | Confirmed information | Applies to |
|---|---|---|
| Professional experience dates | March – December 2026 | Anonymized experience |
| Professional experience domain | Data Processing, Reporting & Digital Solutions | Anonymized experience |
| Production status | Must not be presented as deployed in production | Anonymized experience |
| Internal project name | Must never be published (name withheld in these documents) | Anonymized experience |
| SAR period | August 2025, 1 month | SAR |
| SAR domain | Business Intelligence — Oil & Gas | SAR |
| SAR technologies | Microsoft Power BI, SAP Analytics Cloud | SAR |
| SAR activities | BI environment discovery, concepts/terminology/uses, platform exploration, comparative study, industrial context | SAR |
| SAR positioning | First professional immersion; no production BI, no operational dashboards, no full mastery | SAR |

---

## 3. Global decisions (answered and implemented)

| ID | Priority | Question | Needed for | Owner response |
|---|---|---|---|---|
| G-01 | **P0** | Which frontend stack do you want? (Astro, Next.js, Vite+React, plain HTML/CSS/JS) | Implementation | React |
| G-02 | **P0** | Do you approve the site structure (Home, Projects, Experience, About, Research, Contact)? | Navigation | Yes, but Right now i don't have any research work or paper. Maybe I can have a maintenance page with something like "building.." or soon  |
| G-03 | **P0** | Contact method: `mailto:` link, contact form, or LinkedIn only? | Contact page | All them, Mailto, contact form that will send the message to my mail, LinkedIn i don't think it is usefull in our case ? If you think it's gonna be pertinent and usefull, you can add it |
| G-04 | **P0** | Do you want a downloadable CV? If yes, FR only, EN only, or both? | About / header |Yes ! BOTH |
| G-05 | **P0** | Do you own a domain name, or should hosting use a free subdomain? | Deployment |First I want to use a free subdomain, but maybe in some years or months i can use my own domain name |
| G-06 | **P1** | Visual direction: sober editorial, technical, or minimal academic? | Design system | Sober & minimal academic |
| G-07 | **P1** | Is dark mode required? | Design system |Yes |
| G-08 | **P1** | English variety: British or American spelling? | Translation | American |
| G-09 | **P1** | Source language: French-first or English-first? | Translation workflow |French first |
| G-10 | **P2** | Should project filters (Health / Data / Web / Mobile) exist? | Projects index |Yes but just a choice from the user not a default option, I can add a theme further while adding another project  |
| G-11 | **P2** | Is a blog / notes section planned later? | Architecture |Yes later |

---

## 4. SangConnect

| ID | Priority | Missing information | Impact if unresolved | Owner response |
|---|---|---|---|---|
| SC-01 | **P0** | Exact award: rank (1st, 2nd, special prize?), date, organizer (DIT Hackathon 2026 confirmed) | Cannot state the award precisely | 1rst , August 2026, Dakar Institute of Technology|
| SC-02 | **P0** | Can the award be publicly documented (certificate, announcement, article)? | Claim stays owner-stated only | I'll check later|
| SC-03 | **P0** | Exact personal contribution: ideation only? conceptualization? mockups? technical design? code? pitch? | Contribution block is generic | Every part of the work |
| SC-04 | **P0** | Team size and roles; are teammates OK with being mentioned? | Cannot credit the team correctly | A team of 4, I'll not mention them|
| SC-05 | **P1** | Year / hackathon edition — **Resolved: DIT Hackathon 2026** | Timeline |
| SC-06 | **P1** | Is the public repository link approved for the portfolio? | Link decision | Yes |
| SC-07 | **P2** | One approved visual (screenshot, certificate with permission, or abstract illustration) | Empty media area | Later I'll share some screenshots of our solutions |

**Current safe wording:** "Project awarded at a hackathon (details to be confirmed)." — should not ship without SC-01.

---

## 5. COVID-19 Monitoring Dashboard

| ID | Priority | Missing information | Impact if unresolved |  Owner response |
|---|---|---|---|---|
| CV-01 | **P0** | Was it individual or team work? Exact role? | No contribution statement | Individual, was an academic class project |
| CV-02 | **P0** | What did the dashboard actually show? (indicators, charts, filters, maps) | Cannot write the "Approach" section | I'll check and give you the exhaustive list later|
| CV-03 | **P0** | Data source and period (official dataset? course dataset? simulated?) | Cannot claim real monitoring | Official dataset I assume because it was send by the teacher|
| CV-04 | **P0** | Academic year, course, institution | Context | Licence 1, First academic year, class project, R langage exam
| CV-05 | **P1** | R packages used (ggplot2, dplyr, leaflet, plotly, shinydashboard…) | Stack accuracy | Yes all them and other
| CV-06 | **P1** | 1–2 screenshots (no sensitive data) | Media | **Resolved 2026-12-29:** owner requested gallery expansion; 14 captures from the live public Shiny demo added (historical project dataset ending 12/06/2022); owner review pending
| CV-07 | **P1** | Is a cleaned repository publishable? | Link | **Resolved 2026-12-29:** owner supplied the public V2 repository `https://github.com/Falilou-MFD/Covid_dashboard` and live Shiny demo `https://faliloumfd.shinyapps.io/covid-dashboard/`; both reachable (HTTP 200) and added to the entry |
| CV-08 | **P2** | Any documented result (grade, report, presentation)? | Credibility (optional) | Nope |

> **Follow-up 2026-12-29:** the owner confirmed V2 is up to date and supplied the public repository and Shiny deployment links. The portfolio now links both externally (no iframe configured) and states that the Shiny demo is available online. The V2 branch README/app/data helper were reviewed read-only; the entry's stack/approach/limitations now reflect V2 (plotly maps and DT, historical data ending 12/06/2022, 122 countries after cleaning) and its 14-capture gallery was added.

---

## 6. Woyofal Xam Xam

| ID | Priority | Missing information | Impact if unresolved | Owner response |
|---|---|---|---|---|
| WX-01 | **P0** | Exact personal scope: backend, frontend, infrastructure, tariff model? Solo or team? | Contribution precision | Tariff model and project management, was a academic project, we had to work in a team of 5 to 6 and I was the scrum Master of our team 
| WX-02 | **P0** | Source of the tariff grids (official SENELEC document, course material, approximation)? | Accuracy and legal caution | SENELEC Communication|
| WX-03 | **P0** | Approval of the non-affiliation disclaimer wording | Legal safety | I don' understand but just to clarify we didn't have any affiliation with SENELEC or the Ministery|
| WX-04 | **P1** | Are the tariff values still current? | Avoid outdated figures | Tariff are now outdated, SENELC applied one update since|
| WX-05 | **P1** | Confirm that the "recommendation" must be described as rule-based (not ML) | Honesty | YES i confirm |
| WX-06 | **P1** | 1–2 screenshots (simulation screen, history, admin) | Media | I'll try to provide them. **Update 2026-12-31:** 14 local demo captures added from an isolated Docker Compose run with synthetic accounts and demo database (login/register, simulation, history, recommendations, validation); owner sign-off pending. |
| WX-07 | **P1** | Display name: "Woyofal Xam Xam" or another name? | Title | Wyofal Xam xam|
| WX-08 | **P2** | Add a root README to the repository (owner action) | Public repo quality |

The main objectif this project was project mangament, Kubernetes, devOPS, Startup formation, team working

---

## 7. Hifz

| ID | Priority | Missing information | Impact if unresolved | Owner response |
|---|---|---|---|---|
| HZ-01 | **P0** | What is the application's purpose? (Do not assume from the name.) | No description possible | To help me to learn, revise and recite Quran!
| HZ-02 | **P0** | Current progress: what works today? | Cannot calibrate "in progress" | Initial owner answer: "I can read and listen to the Quran". **Update 2026-12-29:** public repo shows a later MVP (library, reading, guided sessions, evaluation, tracking; audio/sync/group modes absent; local web build cannot save a passage). Copy updated pending owner sign-off. |
| HZ-03 | **P0** | Should the project appear publicly before a usable demo exists? | Include / defer decision | If I can add in progess yes ! |
| HZ-04 | **P1** | Flutter/Dart versions, packages, target platforms | Stack accuracy | I don't remember exactly
| HZ-05 | **P1** | Start date and roadmap | Timeline | Two months ago, not a specific roadmap was defined
| HZ-06 | **P2** | 1–2 screenshots with mock data | Media | Implemented 2026-12-29: expanded to 12 portrait captures from the local experimental Flutter web build with bundled corpus (no passage persistence); pending owner approval |

---

## 8. Professional experiences (two entries)

### 8.1 Anonymized Data & Reporting (March – December 2026)

**Confirmed by the owner (2026-12-07):** period (March-December 2026 I think I can say April-December cause i started on March 24th barely the end of the month), domain (Data Processing, Reporting & Digital Solutions), and the prohibition on presenting it as deployed in production. The internal project name must never appear anywhere; it is intentionally withheld from these documents too.

| ID | Priority | Missing information | Impact if unresolved | Owner response |
|---|---|---|---|---|
| PE-01 | **P0** | Sanitized descriptive title (e.g. "Data & Reporting Analyst") | Page title | I was an intern |
| PE-02 | **P0** | Which of these candidate activities are confirmed: relational database work, data preparation, tracking indicators, reporting, participation in the design of an internal solution? | Core content | All them and more |
| PE-03 | **P0** | Tools/technologies that are safe to name (if any) | Stack block or "not disclosed" | PstgreSQL, DuckDB, Reflex, Airflow, Docker, Keycloak
| PE-04 | **P0** | Exact start/end months within March–December 2026 | Timeline precision — *period confirmed, months to confirm* | Started on March 24th and projected end December 31th |
| PE-05 | **P0** | Explicit sign-off that no sentence can identify the organization or the internal project | Legal safety | ??? |
| PE-06 | **P1** | Business domain wording — *confirmed: Data Processing, Reporting & Digital Solutions*; confirm publication | Context |
| PE-07 | **P2** | Any non-identifying outcome (e.g. "reporting cycle reduced") — only if approved | Results block | Tools that helps to monitore, evaluate, take decision and do projection. Supervisor had to manually do the work every week but right night it's automatic and status can be seen within a batch of 12h (DAG airflow so can be modifier)
| PE-08 | **P1** | Confirm the exact framing of the "not deployed in production" limitation | Avoid implying production | Yes |
| PE-09 | **P1** | May the team context / role level be mentioned generically? | Credibility | Yes, Data Intern |

**Hard rule:** if any doubt remains, publish only: role type + "internal data and reporting solution" + confidentiality notice.

### 8.2 Société Africaine de Raffinage (SAR) — Business Intelligence (August 2025)

**Confirmed by the owner (2026-12-07):** 1-month professional immersion in August 2025, BI / Oil & Gas, discovery of the BI environment, exploration of Microsoft Power BI and SAP Analytics Cloud, comparative study, discovery of the industrial Oil & Gas environment. No production BI solution, no operational dashboard, no full-mastery claim.

| ID | Priority | Missing information | Impact if unresolved | Owner response |
|---|---|---|---|---|
| SAR-01 | **P0** | Exact start/end dates in August 2025 (duration: 1 month confirmed) | Timeline | August 4th - August 29th |
| SAR-02 | **P0** | Approved descriptive title (immersion / intern / observer?) — no formal title confirmed | Page title | Intern |
| SAR-03 | **P0** | Exact comparative-study criteria and deliverable (document, presentation, internal note) | Cannot describe the study precisely | Internal Document |
| SAR-04 | **P0** | Formal approval to publish the organization name "Société Africaine de Raffinage (SAR)" | Naming | Yes |
| SAR-05 | **P0** | Sign-off on the framing: no production BI, no operational dashboard, no full mastery | Prevent overstatement |No production
| SAR-06 | **P1** | Confirm the wording "acteur du raffinage au Sénégal" / "major refining actor" | Context accuracy | acteur principal même 
| SAR-07 | **P1** | Was any dashboard or prototype produced? If not, confirm "none" | Prevent invention | Yes on both tools I used |
| SAR-08 | **P1** | May the comparative study's conclusions be summarized publicly? | Content depth | Nope |
| SAR-09 | **P1** | Confirm "first professional immersion" wording | Narrative accuracy | Yes I like it, is tit correct |
| SAR-10 | **P2** | Any approved visual (default: none) | Media | Maybe the Logo of SAR

---

## 9. Data Lab

| ID | Priority | Missing information | Impact if unresolved | Owner response |
|---|---|---|---|---|
| DL-01 | **P0** | Dataset provenance and license for each experiment | Legal and scientific honesty | For some of them the teacher, Kaggle, Generated. No license |
| DL-02 | **P0** | Were the experiments individual, guided, or team-based? | Contribution accuracy | Individual and Guided for the others |
| DL-03 | **P0** | Confirm that no metric will be displayed (none is documented) | Prevent fabrication | **Implementation 2026-12-31 (ADR-027):** only verified source-notebook outputs and reference runs are published, with limits; owner sign-off on metrics/cards still pending (do not treat as approved by default).
| DL-04 | **P1** | Should Space links be displayed (cold-start warning)? | UX | **Implementation 2026-12-31 (ADR-027):** four existing Spaces are linked with cold-start/quota and verification-status notes; no new Space published; owner sign-off pending.
| DL-05 | **P1** | Should `projet_ecg` be a separate project instead of a Data Lab experiment? | Information architecture | Owner: "Why not? But this project was not complete, I failed to succeed it entirely." **Resolved 2026-12-30:** ECG was moved out of Data Lab into its own V2 entry (ADR-024). |
| DL-06 | **P2** | Should `scraper` and `my_data_app` be included? (currently excluded) | Completeness | I think they are complete, what remain to be complete ?
| DL-07 | **P2** | Add READMEs/model cards to the Spaces (owner action) | Public artifact quality | Ok I'll try

---

## 10. Research Interests

| ID | Priority | Missing information | Impact if unresolved | Owner response |
|---|---|---|---|---|
| RI-01 | **P0** | Separate page or single section on Home? | Navigation | Separate page 
| RI-02 | **P0** | Any publication, thesis, research internship, or affiliation? (If none, confirm "none") | Avoid implying expertise | Not yet |
| RI-03 | **P1** | Courses, readings, or academic work supporting this interest | Substance | None |
| RI-04 | **P1** | Priority topics among: surveillance, access to care, data quality, equity, AI in healthcare, health data science | Specificity | Yes |
| RI-05 | **P2** | Intended direction (Master's, research collaboration, self-study) | Narrative | Master, Research Collaboration, PhD |

---

## 11. Optional projects and newly added entries

| ID | Priority | Question | Impact | Owner response / status |
|---|---|---|---|---|
| OP-01 | **P1** | Add Pass'Tranquille as an additional project? | Strong candidate | Yes — **added 2026-12-29** as a non-featured entry (ADR-022); 14 local demo captures (demo dataset 2026.12-demo.1, verified OpenStreetMap basemap); contribution/status copy and captures await owner sign-off |
| OP-02 | **P1** | If yes: hackathon/course context, data provenance, team role | Content accuracy | Owner: "Course, generated while observing". Portfolio treats it as a course project on an unofficial demonstration network with generated/illustrative data. Personal contribution wording (RAPTOR engine, FastAPI, PostgreSQL/PostGIS, React interface) is drafted from the public repository and needs owner confirmation. |
| OP-03 | **P1** | Add the ECG project as its own entry? | Health/ML narrative | **Added 2026-12-30** as non-featured V2 entry (ADR-024) after owner supplied the GitHub V2 branch and Colab notebook; verified results and 6 figures included; year/contribution/gallery/featured status await owner sign-off |
| OP-09 | **P1** | Confirm ECG V2 entry year (currently omitted), contribution wording, `academic` + `prototype` status, six result figures and GitHub V2/Colab links | Entry accuracy/approval | Drafted from verified V2 repository artifacts; awaiting owner confirmation |
| OP-10 | **P1** | Should ECG be featured on the homepage/CV (would require regenerating sanitized CV PDFs)? | Visibility | Currently non-featured and excluded from CV; owner decision pending |
| OP-11 | **P1** | Confirm Chatbot-Gouvernement entry title, order (9), status (`prototype`), year (2026), contribution wording, GitHub-only link and 20 simulated-demo captures | Entry accuracy/approval | **Added 2026-12-30** as non-featured prototype (ADR-025); no online demo, no numerical retrieval results and no explicit licence; 20 captures clearly labelled as local simulated-demo demonstrations without Gemini API key; owner sign-off pending |
| OP-12 | **P1** | Should Chatbot-Gouvernement be featured on the homepage/CV (would require regenerating sanitized CV PDFs)? | Visibility | Currently non-featured and excluded from CV; owner decision pending |
| OP-13 | **P2** | Provide a Gemini key/index or authorize a self-hosted synthetic deployment to show real RAG output? | Demo authenticity | Not available (`GOOGLE_API_KEY`/`GEMINI_API_KEY` unset); existing captures are simulated demonstrations, no live LLM output claimed |
| OP-04 | **P2** | Add `ges_abs_ret` (after repo cleanup and author confirmation)? | Extra proof of Flask/Docker | No |
| OP-05 | **P2** | Add `Sante_Front` as a UI mockup? | Design evidence | Yes, deferred |
| OP-06 | **P2** | Add `projet_fin` / `Back` (after security cleanup)? | Backend evidence | Yes, first-year final project — deferred pending cleanup |
| OP-07 | **P1** | Add TAM and confirm its public naming, association scope, role/contribution, and status? | New public repo | **Added 2026-12-29** as non-featured prototype in development (ADR-022) from public repository evidence and a local demo run; 15 synthetic demo captures including an access-denied state. Owner must confirm the association name/scope and that the described contribution is accurate. |
| OP-08 | **P1** | Authorize a public app URL for an interactive demo? | ADR-019 | None currently authorized/deployed; support exists but no `embedUrl` is configured. |

---

## 12. Repository hygiene and security (owner actions)

> These are recommendations. **Nothing was modified.** They are not strictly blocking the portfolio, but they affect what can be linked safely.

| ID | Priority | Action | Repository | Owner response |
|---|---|---|---|---|
| SEC-01 | **P0** | Rotate any credentials in the committed `.env`, then remove it from history | `twitter_bot` | Yes, anywhere it's necessary |
| SEC-02 | **P0** | Remove `app.db` and `venv/` from the repository; check for personal data | `ges_abs_ret` | Yes |
| SEC-03 | **P0** | Move `SECRET_KEY` to an environment variable; restrict CORS; remove demo credentials from code | `projet_fin` | Yes |
| SEC-04 | **P1** | Restrict CORS; remove `.venv` from the repository | `Back` |
| SEC-05 | **P1** | Verify `frontend/.env` contains no secret; keep only `.env.example` | `Projet_DevOPS_L3` | Yes |
| SEC-06 | **P1** | Review the published CV PDF for personal data (phone, address) | `portfolio` | I think I will think go with these data
| SEC-07 | **P2** | Add LICENSE files where reuse is intended | All |
| SEC-08 | **P2** | Add descriptions, topics and screenshots to flagship repositories | SangConnect, Woyofal, ECG |
| SEC-09 | **P2** | Remove `__pycache__`, `.pyc`, `venv` from git tracking | Multiple |
| SEC-10 | **P2** | Verify scraping terms of service before publishing raw datasets | `scraper`, `my_data_app` |
| SEC-11 | **P1** | Review/remove the tracked `.env` file from the repository and rotate any credentials if present; do not copy its contents into the portfolio | `TAM` | Not modified (ADR-008); no values exposed |
| SEC-12 | **P1** | Review test-account credentials in `COMPTES_TEST.md` before any public deployment or portfolio link expansion; change credentials and consider removing the file from history | `SangConnect_bis` | Not modified (ADR-008); no values exposed |

---

## 13. GitHub profile improvements (optional, not blocking)

| ID | Priority | Action |
|---|---|---|
| GH-01 | P1 | Set a display name and a short bio |
| GH-02 | P1 | Pin 3–4 flagship repositories |
| GH-03 | P2 | Align the profile README badges with demonstrated technologies |
| GH-04 | P2 | Add descriptions and topics to flagship repositories |
| GH-05 | P2 | Add a profile README section linking the portfolio (once online) |

---

## 14. Decisions explicitly deferred

| Decision | Reason |
|---|---|
| Frontend framework | Must follow content validation |
| Hosting provider | Depends on framework and domain |
| CMS | Not needed for 12 static entries |
| Analytics | Privacy decision, not requested |
| Blog | Out of scope |
| Dark mode | Implemented |

### Added since the original open items (2026-12-29)

- Project media/galleries (ADR-021/026/027): implemented and expanded to 120 captures across 9 galleries (Woyofal Xam Xam 14 local Docker Compose demo captures, Chatbot-Gouvernement 20, COVID-19 14, Data Lab 10 public ClusterApp/source-notebook captures, ECG 6 V2 result figures, SangConnect 15, Hifz 12, Pass'Tranquille 14, TAM 15), owner approval pending.
- Data Lab enrichment (ADR-027): implemented 2026-12-31 on the existing featured entry with eight workflow cards (one per workflow), eight Colab notebooks in `notebooks/data-lab/` (all executed locally in temp), links to six GitHub repositories, eight notebooks and four existing Hugging Face Spaces with verification status notes, published source results/limits, and a 10-capture gallery; no repository/Space modified and no new Space; owner sign-off pending. Colab links point to branch `staging` and must be updated if the notebooks move to another branch.
- Palette softening and project-section rename (ADR-023): implemented 2026-12-29, owner confirmation pending.
- Interactive demo iframe support (ADR-019): implemented click-to-load mechanism; no public iframe URL authorized. COVID-19 dashboard has an external Shiny demo link; ECG links to GitHub V2 and its Colab notebook; Chatbot-Gouvernement links only to GitHub (no online demo).
- Pass'Tranquille/TAM entries and Hifz copy update (ADR-022): implemented pending owner sign-off.
- ECG V2 entry (ADR-024): implemented 2026-12-30 as non-featured academic project, with verified results (57.7% accuracy, macro-F1 0.540, macro-AUROC 0.862 on 71 unique test images), limits, CC BY 4.0 attribution and 6 result figures; owner sign-off pending.
- Chatbot-Gouvernement entry (ADR-025): implemented 2026-12-30 as non-featured prototype (12 entries / 37 pages), with verified 9-PDF/95-page corpus, FastAPI/FAISS/BM25/RRF/React facts, explicit no-online-demo/no-metrics/no-licence limits, 20 captures from a local simulated demo backend and explicit no-Gemini-key/no-affiliation disclosure; owner sign-off pending.
- Woyofal Xam Xam gallery (ADR-026): implemented 2026-12-31 on the existing featured entry with 14 local Docker Compose captures, synthetic demo accounts, demo PostgreSQL data, obsolete historical tariff grid note and non-affiliation disclosure; owner sign-off pending. The read-only repository audit noted residual historical-secret rotation actions in `AUDIT.md`; no secret value was copied.
- TAM and `SangConnect_bis` repository hygiene findings (SEC-11/SEC-12): flagged, untouched.

---

## 15. Review checklist for the owner

### Final review before launch (initial implementation answers are integrated)

- [ ] Review FR/EN copy for all 12 entries
- [ ] Confirm the softened slate palette and “Projets & réalisations” / “Projects & Work” naming (ADR-023)
- [ ] Sign off Pass'Tranquille contribution/status wording and data note
- [ ] Sign off TAM public naming/association scope, role/contribution and status
- [ ] Sign off updated Hifz MVP wording and gallery captions
- [ ] Sign off ECG V2 entry year, contribution wording, status, GitHub V2/Colab links and 6 result figures; decide whether to feature it (ADR-024)
- [ ] Sign off Chatbot-Gouvernement entry status/year, contribution wording, GitHub-only link, 20 captures and simulated-demo/no-affiliation disclosure; decide whether to feature it (ADR-025)
- [ ] Approve all nine screenshot galleries and notes (120 captures; ADR-021/024/025/026/027), including the 14 Woyofal Xam Xam local demo captures, the COVID-19 Shiny demo captures, the 10 Data Lab captures, the ECG V2 result figures and the 20 Chatbot-Gouvernement simulated-demo captures
- [ ] Sign off Data Lab enrichment (ADR-027): eight workflow cards (one per workflow), eight Colab notebooks/links on branch `staging`, GitHub/Colab/Hugging Face Space links and verification status notes, published source results/limits, and confirm branch strategy for Colab links
- [ ] Decide whether any interactive demo URL is authorized (ADR-019)
- [ ] Confirm SEC-11/SEC-12 hygiene actions for TAM and `SangConnect_bis`
- [ ] Re-run Lighthouse/overflow checks after media changes if desired
- [ ] Confirm no-fabrication and confidentiality sign-off (ADR-003/ADR-004)
- [ ] Explicit final deployment authorization and Vercel configuration (ADR-020)

---

## 16. What was deliberately not done

- No repository was created, edited, archived, renamed, or deleted.
- No public profile was modified.
- No Space, model, or dataset was created, and no existing Hugging Face Space was modified; no fake public Gradio link was published.
- No frontend code was written during the initial content/audit phase (implementation began only after owner authorization).
- No metric, award, dataset, or technology was invented.
- No confidential professional detail was requested beyond what the owner volunteers.
- No professional experience was turned into an expertise claim.
