# REPOSITORY AUDIT — GitHub & Hugging Face

| Field | Value |
|---|---|
| Audit date | 2026-12-07 |
| Profiles | [github.com/Falilou-MFD](https://github.com/Falilou-MFD) · [huggingface.co/Falilou-MFD](https://huggingface.co/Falilou-MFD) |
| Method | Public REST APIs, raw README files, repository file trees, language statistics, Space metadata and source files |
| Mutations | **None.** No repository, Space, dataset or profile was modified |
| Scope limits | Public data only; no private repositories; no build, test or runtime execution; no award verification |
| Update note | 2026-12-07 — professional experiences added to the portfolio scope; no new public artifact exists for them, so this audit is unchanged. **2026-12-29 — read-only follow-up in §12 covers Hifz, `SangConnect_bis`, updated Pass'Tranquille evidence and TAM; no repository, Space, model, dataset or profile was modified.** **2026-12-30 — read-only follow-up in §13 covers the owner-supplied `projet_ecg` V2 branch and Colab notebook, and §14 covers `Chatbot-Gouvernement`; no repository, Space, model, dataset or profile was modified.** |

---

## 1. Executive summary

### GitHub

- **32 public repositories**, 0 forks, 0 stars, 2 followers, account created 2024-01-19.
- **Five repositories deserve a closer review:** `SangConnect`, `PassTranquille_Dakar_JOJ2026`, `Projet_DevOPS_L3` (Woyofal), `projet_ecg`, and conditionally `ges_abs_ret`. `Sante_Front` remains a UI mockup only.
- **Most repositories are course exercises, empty repositories, early prototypes, duplicates or security risks:** 25 of 32 are not recommended for the portfolio.
- **Documentation is bimodal:** four repositories have substantial READMEs; the rest have no README or a one-line stub.
- **No repository has a license file.** Default copyright applies, which limits reuse.
- **Almost no repository has a description or topics**, except `ges_abs_ret`, `my_data_app` and the profile repository.
- **No released/deployed application was verified.**
- **Security hygiene issues** were found in several repositories (committed `.env`, committed virtual environments, committed SQLite database, hardcoded secret key).

### Hugging Face

- **0 public models**, **0 public datasets**, **4 public Spaces** (Gradio).
- Spaces: car price regression, vehicle condition classification, student performance regression, seller clustering.
- **All Spaces use the free CPU tier and are currently sleeping** (cold start on first visit).
- **Documentation quality is poor:** all four READMEs are the default Hugging Face template; no model card, no dataset provenance, no metrics, no limitations.
- The Spaces are legitimate portfolio demonstrations of the data pipeline, but **cannot support any performance claim**.

### Overall recommendation

Present the **8 validated entries** at the time of the initial audit, now **12 curated entries** after the 2026-12-30 follow-ups (9 projects, 1 research focus, 2 experiences), with 3 featured project cards and a separate Experience section. The strongest technical evidence is `SangConnect`/`SangConnect_bis` (project quality), `PassTranquille` (architecture and README), `Projet_DevOPS_L3`/Woyofal (full-stack + DevOps), the four Hugging Face Spaces (grouped under Data Lab), the COVID-19 V2 Shiny dashboard, the ECG V2 branch (verified test metrics, model card, report, tests and result figures, though with modest performance and explicit clinical limits), and `Chatbot-Gouvernement` (FastAPI/FAISS/BM25/RRF retrieval backend, React frontend, 9-PDF/95-page corpus and evaluation harness, with no online demo, published numerical results or declared licence). Hifz and TAM also have public repositories; the owner supplied the public COVID-19 dashboard V2 repository and live Shiny demo on 2026-12-29, the ECG V2 branch/Colab notebook on 2026-12-30, and the public `Chatbot-Gouvernement` repository on 2026-12-30. The two professional experiences have **no public evidence by design**: SAR is owner-stated and publishable at organization level; the 2026 experience is confidential.

---

## 2. Audit method and grading

### README quality rubric

| Grade | Definition |
|---|---|
| **A** | Purpose, architecture, setup, usage, limitations; substantial and specific |
| **B** | Purpose and setup present; some sections missing or claims unverified |
| **C** | Minimal but usable; missing key sections |
| **D** | One-line stub or title only |
| **F** | No README, empty, or unreadable file |

### Portfolio verdict

| Verdict | Meaning |
|---|---|
| **Include** | Recommended for the portfolio, possibly after content work |
| **Conditional** | Only after specific fixes or owner decisions |
| **Exclude** | Not suitable (exercise, empty, duplicate, or risky) |
| **Profile** | Profile configuration repository, not a project |

---

## 3. GitHub profile

| Field | Value |
|---|---|
| Login | `Falilou-MFD` |
| Display name | Not set |
| Bio | Not set |
| Location | Not set |
| Blog | Empty |
| Public repositories | 32 |
| Followers / following | 2 / 5 |
| Account created | 2024-01-19 |
| Last profile update | 2026-10-28 |
| Profile README | Present (auto-generated style, ~6.9 KB) |
| LinkedIn | `linkedin.com/in/faliloumfd` (linked from profile README) |

**Profile README observations**

- Lists a very broad technology stack (Hadoop, Kafka, Spark, Hive, Scala, Google Cloud, Elasticsearch, Drupal, etc.).
- Very few of these appear in the public repositories. This creates a credibility gap with technical reviewers.
- Contains GitHub stats/trophy/quote widgets from third-party services.
- No project showcase, no pinned repositories, no description of current focus.
- No pronouns/location/company; not blocking, but reduces discoverability.

**Recommendation:** keep the profile README out of the portfolio content; use it only as a link target. If the owner wants to improve it later, align the badges with actual projects (separate task, no change made).

---

## 4. Repository inventory (all 32)

Legend: **Lang** = primary language reported by the API · **Last push** = last commit date · **README** = quality grade.

| # | Repository | Lang | Size | Last push | Description | README | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | `SangConnect` | JavaScript | 12.3 MB | 2026-08-21 | None | **A** | **Include** |
| 2 | `PassTranquille_Dakar_JOJ2026` | Python | 571 KB | 2026-06-17 | None | **A-** | **Include (optional)** |
| 3 | `projet_ecg` | Jupyter Notebook | 955 KB | 2026-02-17 | None | **B+** | **Conditional** |
| 4 | `Projet_DevOPS_L3` (Woyofal) | Python | 489 KB | 2025-12-12 | None | **F** (root) / **B** (frontend) | **Include (after fixes)** |
| 5 | `ges_abs_ret` | Python | 11.6 MB | 2025-06-23 | "Application de gestion des absences et retards" | **C+** | **Conditional** |
| 6 | `projet_fin` | Python | 24.9 MB | 2024-09-14 | None | **F** | **Exclude** |
| 7 | `Back` | Python | 19.4 MB | 2024-09-22 | None | **F** | **Exclude** |
| 8 | `Front_RH` | HTML | 19 KB | 2025-07-29 | None | **F** | **Exclude** |
| 9 | `Sante_Front` | HTML | 4.0 MB | 2025-06-16 | None | **F** (corrupted UTF-16) | **Conditional** |
| 10 | `scraper` | Python | 278 KB | 2025-02-19 | None | **F** | **Exclude** |
| 11 | `my_data_app` | Python | 10 KB | 2025-02-06 | "Deploiement de l'application Steamlit en TP de classe" | **D** | **Exclude** |
| 12 | `projet_ML` | Python | 6 KB | 2025-05-02 | None | **D** | **Exclude** |
| 13 | `twitter_bot` | Ruby | 9 KB | 2025-04-24 | None | **F** | **Exclude** (security) |
| 14 | `Falilou-MFD` | — | 7 KB | 2025-12-01 | "Config files for my GitHub profile." | A (profile) | **Profile** |
| 15 | `portfolio` | HTML | 2.1 MB | 2025-03-23 | None | **F** | **Exclude** (predecessor) |
| 16 | `Portfolio-html` | HTML | 1.1 MB | 2024-03-17 | None | **D** | **Exclude** |
| 17 | `TP6-CI-CD` | HTML | 6 KB | 2025-06-02 | None | **D** | **Exclude** |
| 18 | `TP5-CI-CD` | HTML | 10 KB | 2025-05-30 | None | **D** | **Exclude** |
| 19 | `ruby_etp4a_3` | Ruby | 19 KB | 2025-04-18 | None | **D** | **Exclude** |
| 20 | `ruby_etp4a_2` | Ruby | 3 KB | 2025-04-18 | None | **C** | **Exclude** |
| 21 | `ruby_etp4a` | — | 0 KB | 2025-04-17 | None | **F** | **Exclude** (empty) |
| 22 | `groupe8` | HTML | 7 KB | 2025-04-09 | None | **D** | **Exclude** |
| 23 | `googletp4a` | CSS | 6 KB | 2025-04-09 | None | **F** | **Exclude** |
| 24 | `git-thp` | — | 0 KB | 2025-04-09 | None | **F** | **Exclude** (empty) |
| 25 | `calculatrice` | HTML | 3 KB | 2025-03-18 | None | **D** | **Exclude** |
| 26 | `facture` | HTML | 7 KB | 2025-03-18 | None | **D** | **Exclude** |
| 27 | `gestionnaire_contact` | JavaScript | 7 KB | 2025-03-18 | None | **D** | **Exclude** |
| 28 | `Projet1` | Python | 2 KB | 2024-06-21 | None | **F** | **Exclude** |
| 29 | `Projet2` | Python | 0 KB | 2024-06-11 | None | **F** | **Exclude** (empty) |
| 30 | `Projet3` | — | 0 KB | 2024-06-12 | None | **F** | **Exclude** (empty) |
| 31 | `Projettesteste` | — | 0 KB | 2024-06-11 | None | **F** | **Exclude** (empty) |
| 32 | `Falilou` | — | 0 KB | 2025-05-12 | None | **F** | **Exclude** (empty) |

> "Size" is the repository size reported by GitHub (includes history and, in some cases, committed virtual environments).

---

## 5. Detailed audit — relevant repositories

### 5.1 SangConnect

| Criterion | Finding |
|---|---|
| Description | None |
| Primary language | JavaScript (6.16 MB), then HTML (858 KB), Java (229 KB), TypeScript (88 KB), CSS |
| Frameworks / technologies | Java, Spring Boot, Vaadin Flow, PostgreSQL, Flyway, Spring Security, Docker Compose, Mailhog, ZXing, PDFBox, PWA |
| README | **A** — ~18 KB; features, architecture, setup, deployment, known limitations |
| Project status | Active prototype; last push 2026-08-21; README references phases 1–5 and a planned Render deployment |
| Screenshots / demo | **None** in repository; no public demo URL |
| License | None |
| Topics / stars | None / 0 |
| Portfolio suitability | **High**, but content must separate project from personal contribution |

**Strengths**

- Detailed, honest README that documents limitations (simulated SMS, synthetic history, no real-time push).
- Real domain modeling: blood groups, stock thresholds, FEFO batch consumption, donor eligibility rules, PDF reports, QR donor cards.
- Clear role separation (public, donor, bank, admin) and security work (BCrypt, email confirmation).

**Weaknesses / risks**

- README is written as an implementation handoff ("Portage backend/frontend Java du prototype HTML…"), not as a portfolio presentation.
- No description, no topics, no screenshot, no license.
- The JavaScript volume is mostly generated Vaadin frontend code — do not present it as hand-written JS.
- **Award claim is not documented** anywhere in the repository.
- Demo credentials are published in the README (acceptable for a demo, but should be changed before any public deployment).

**Verdict:** Include as a flagship project, with a rewritten portfolio summary and an explicit contribution statement. Keep the technical stack labeled as "project stack".

---

### 5.2 PassTranquille_Dakar_JOJ2026

| Criterion | Finding |
|---|---|
| Description | None |
| Primary language | Python (66 KB) |
| Frameworks / technologies | Streamlit, Folium, PostgreSQL/PostGIS, scikit-learn (Gradient Boosting Regressor), Dijkstra + Yen k-shortest paths, Docker Compose |
| README | **A-** — architecture diagram, file map, install steps, network description, algorithm explanation |
| Project status | Prototype; last push 2026-06-17; single-day push window |
| Screenshots / demo | `network_map_preview.png` present; no live demo |
| License | None (README mentions MIT, no LICENSE file) |
| Portfolio suitability | **High** — added as a non-featured project on 2026-12-29 (ADR-022, pending owner sign-off) |

**Strengths**

- Strongest architecture documentation of all repositories.
- Combines graph algorithms, geospatial data, a prediction model and an interactive map.
- Concrete figures in README: 136 stops, 22 routes, 1000+ trips, 5000+ edges — **these are project data claims, not verified independently**.
- Includes a visual preview asset.

**Weaknesses / risks**

- Initially not in the owner's validated list of 7; added 2026-12-29 after the owner confirmed “Course, generated while observing”.
- Data provenance: owner confirms the data is generated/illustrative and the network is an unofficial demonstration network. Do not present figures as official.
- `traffic_model.pkl` is committed; training script and evaluation are not in the repository.
- `__pycache__` committed.
- No description, no license, no live demo.
- Hackathon/competition context unknown; treated as a course project.

**Verdict:** Added as a non-featured course project on an unofficial demonstration network, with generated/illustrative data, no operational use, no public deployment, and 14 local captures from demo dataset 2026.12-demo.1 with verified OpenStreetMap basemap tiles. Contribution wording is drafted from the repository and awaits owner confirmation (ADR-022).

---

### 5.3 projet_ecg

| Criterion | Finding |
|---|---|
| Description | None |
| Primary language | Jupyter Notebook (1.33 MB) + Python (43 KB) |
| Frameworks / technologies | TensorFlow/Keras, EfficientNetB0 (transfer learning), OpenCV |
| README | **B+** — complete structure, install, pipeline, architecture; but performance is "expected" |
| Project status | Academic (L3 Big Data, Computer Vision course); last push 2026-02-17 |
| Screenshots / demo | None; only 7 files, no dataset, no trained model |
| License | None (README says educational use) |
| Portfolio suitability | **Conditional** |

**Strengths**

- Clean, well-separated code: `config.py`, `preprocessing.py`, `train.py`, `predict.py`, notebook.
- Complete pipeline description (resize, grayscale, denoising, CLAHE, normalization, split, augmentation).
- Medical disclaimer already present in the README.

**Weaknesses / risks**

- README states **expected** accuracy (85–95%) with no evidence of a completed training run.
- No dataset, no trained weights, no confusion matrix, no results file in the repository.
- Classes include "Myocardite", "Arrythmie", "Ancienne" — clinically sensitive; must not be presented as a diagnostic tool.
- Dataset origin and licensing unknown.

**Verdict (initial audit, 2026-12-07):** Include only as an **academic learning project**, with no performance claim. Do not use in a "health AI" claim without a documented evaluation.

**Update — 2026-12-30 (branch `V2`, read-only; see §13):** The owner supplied a new V2 branch and Colab notebook. V2 supersedes the initial V1 findings above: it includes the trained model, results, model card, report, tests, MIT code licence and CC BY 4.0 dataset attribution; it corrects the taxonomy (IDM, Antecedent_IDM, Arythmie instead of the erroneous V1 labels), fixes the scaling bug and duplicate leakage (928 source files → 491 unique images; 350/70/71 split), and publishes measured test results (57.7% accuracy, macro-F1 0.540, macro-AUROC 0.862 on 71 unique images) together with baselines and limits. It remains a research demonstrator, not a validated diagnostic tool, and is now included as the non-featured ECG project entry (ADR-024).

---

### 5.4 Projet_DevOPS_L3 (Woyofal Xam Xam)

| Criterion | Finding |
|---|---|
| Description | None (package.json describes "Application de simulation Woyofal (Senelec)") |
| Primary language | Python (37 KB), JavaScript (30 KB), CSS, Dockerfile, HTML |
| Frameworks / technologies | Django 5.2, DRF, SimpleJWT, PostgreSQL, React 18, MUI 5, Axios, React Router 6, Recharts, Docker, Kubernetes, Nginx, Gunicorn |
| README | **F** at root (title only); frontend README **B** (setup, palette, endpoints, mock mode) |
| Project status | Academic L3 DevOps, branch `travail-final`, last push 2025-12-12 |
| Screenshots / demo | Logo only; no screenshot, no live demo |
| License | None |
| Portfolio suitability | **High**, after documentation fixes |

**Strengths**

- Genuinely full-stack: authenticated API, simulation engine, history, React UI, containerization and Kubernetes manifests.
- Real tariff logic with decimal handling: fixed fees, communal tax, VAT, progressive brackets.
- Infrastructure breadth: Dockerfiles, Compose, K8s Deployment/StatefulSet/Ingress/PVC, Nginx.
- Frontend includes a mock-API mode, useful for demos without backend.

**Weaknesses / risks**

- **The "ML" recommendation is rule-based IF/ELSE**, explicitly described in code as fictitious rules. Must never be labeled Machine Learning.
- Root README missing; `frontend/frontend-report.md` is empty.
- `.env` file exists in the frontend folder; check for secrets before publishing (not opened during audit).
- Uses SENELEC / Woyofal trademarks — non-affiliation disclaimer required.
- No screenshot, no deployed demo.
- Tariff values must be checked against current official grids.

**Verdict:** Include as the Woyofal prototype. Rewrite the summary, add a screenshot, add a disclaimer, and state the rule-based nature of the recommendation.

---

### 5.5 ges_abs_ret

| Criterion | Finding |
|---|---|
| Description | "Application de gestion des absences et retards" |
| Primary language | Python (6.7 MB — mostly committed venv), then PowerShell, JavaScript, CSS, C, HTML |
| Frameworks / technologies | Flask, SQLite (`app.db`), Docker, Docker Compose, Gunicorn, SMTP, Jenkinsfile |
| README | **C+** — context, stack, architecture, run steps, but placeholder authors |
| Project status | Academic microservices project; last push 2025-06-23 |
| Screenshots / demo | Explicitly "à ajouter" — none |
| License | README says MIT; **no LICENSE file** |
| Portfolio suitability | **Conditional** |

**Strengths**

- End-to-end Flask application with authentication, student/teacher dashboards, email notifications.
- Dockerized with Gunicorn; Jenkinsfile present.

**Weaknesses / risks**

- **A committed `venv/`** (hundreds of files) and **`app.db`** (possible personal data / password hashes).
- README still contains "**Votre Nom**" and "Autres membres" placeholders — authorship is unclear.
- Claims MIT without a license file.
- Committed `__pycache__` and `.pyc` files.
- No screenshot.

**Verdict:** Do not include as-is. Only after cleaning the repository and confirming authorship. Not required for the portfolio.

---

## 6. Repository families and duplicates

### Student collaboration platform (two implementations)

- `projet_fin` — FastAPI, SQLAlchemy, MySQL, JWT (`python-jose`), bcrypt/passlib; modules: students, admins, forum users, subjects, profiles, discussions, messages.
- `Back` — FastAPI, SQLAlchemy, Alembic, routers: admin, user, discussion, message, subject, student, auth. Returns "Welcome to the DIT application!".

These are academic group projects (the old portfolio calls it "Backend d'une application de collaboration étudiante avec FastAPI"). They are **not** in the validated entries. Both have **no README** and commit their virtual environments (24.9 MB and 19.4 MB).

**Risks:** hardcoded `SECRET_KEY = "DIT_PROJECT1"`, a fake user database with a known password, `allow_origins=["*"]`, and a hardcoded local SQLite database. **Do not link these repositories** without a security cleanup.

### Health UI prototypes

- `Sante_Front` — "Santé+360", static multi-page UI (login, dashboard, map, chatbot, symptoms, emergency, profile). HTML/CSS/JS only, no backend. README is a corrupted UTF-16 file.
- `Front_RH` — "EasyHR Pro", single-page HR dashboard, Bootstrap, static.

**Verdict:** Design mockups, not functional products. Could illustrate UI skills, but not as "projects" without a backend or clear scope.

---

## 7. Security, privacy and licensing findings

> No repository was modified. The items below are **recommendations** for the owner.

| Severity | Repository | Finding | Recommended action |
|---|---|---|---|
| **High** | `twitter_bot` | `.env` file committed | Rotate any exposed keys; remove from history; add `.gitignore` |
| **High** | `ges_abs_ret` | `app.db` committed with application data; `venv/` committed | Remove DB and venv from the repository; check for personal data |
| **High** | `projet_fin` | Hardcoded `SECRET_KEY`, known demo password, CORS `*` | Move secrets to environment variables; restrict CORS |
| **Medium** | `Back` | CORS `*`; committed `.venv` (4010 files) | Restrict CORS; remove venv |
| **Medium** | `Projet_DevOPS_L3` | `frontend/.env` committed | Verify it contains no secret; add `.env.example` only |
| **Medium** | `portfolio` | CV PDF and profile photo published | Confirm personal data is acceptable; prefer a sanitized CV |
| **Low** | `SangConnect` | Demo credentials in README | Change before any public deployment |
| **High** | `TAM` (follow-up) | Tracked `.env` file in the repository | Review contents, rotate credentials if present, remove from history; no values were copied into the portfolio |
| **Medium** | `SangConnect_bis` (follow-up) | `COMPTES_TEST.md` contains test-account credentials | Change/remove before any public deployment; no values were copied into the portfolio |
| **Low** | All repositories | No LICENSE file | Add a license if reuse is intended |
| **Legal** | `scraper`, `my_data_app` | Scraped marketplace data | Verify terms of service; do not republish raw data |

**No public secrets were exploited or tested.** The presence of a `.env` file does not prove it contains live credentials; it should be checked by the owner.

---

## 8. Hugging Face audit

### 8.1 Profile

| Field | Value |
|---|---|
| Profile URL | https://huggingface.co/Falilou-MFD (HTTP 200) |
| Public models | **0** |
| Public datasets | **0** |
| Public Spaces | **4** |
| Profile README | None found |

### 8.2 Spaces

All four Spaces use Gradio, the free `cpu-basic` hardware, and are in `SLEEPING` runtime state. The `*.hf.space` domains are `READY`, so links work but the first load may take tens of seconds.

#### `Falilou-MFD/selling-price-prediction`

| Field | Value |
|---|---|
| Title | Selling Price Prediction |
| Created | 2025-12-09 |
| SDK | Gradio 6.0.2 |
| License | apache-2.0 |
| Files | `app.py`, `Car_dataset.csv`, `rf_model.joblib`, 3 encoders, `scaler.joblib`, `requirements.txt` |
| Task | Predict a car's selling price (regression) |
| Inputs | Kms driven, present price, fuel type, seller type, transmission, age |
| Outputs | Predicted selling price (textbox) + batch CSV prediction |
| Model | Random Forest (`rf_model.joblib`) |
| Documentation | **Default template only** |
| Metrics | **None documented** |

#### `Falilou-MFD/Etat-voiture`

| Field | Value |
|---|---|
| Title | Etat Voiture |
| Created | 2025-12-14 |
| SDK | Gradio 6.1.0 |
| License | apache-2.0 |
| Files | `app.py`, `Car_Data.csv`, `xgb_model.joblib`, 4 encoders, `scaler.joblib` |
| Task | Predict whether a vehicle is new or used |
| Inputs | Brand, year, gearbox, price, neighborhood |
| Outputs | Predicted condition + batch CSV |
| Model | XGBoost |
| Documentation | **Default template only** |
| Metrics | **None documented** |

#### `Falilou-MFD/Student_Performance`

| Field | Value |
|---|---|
| Title | Student Performance |
| Created | 2025-12-14 |
| SDK | Gradio 6.1.0 |
| License | apache-2.0 |
| Files | `app.py`, `Student_Performance.csv`, `xgb_model.joblib`, `Extra.joblib`, `scaler.joblib` |
| Task | Predict a student's performance index (regression) |
| Inputs | Hours studied, previous scores, extracurricular activities, sleep hours, sample papers practiced |
| Outputs | Performance index + batch CSV |
| Model | XGBoost |
| Documentation | **Default template only** |
| Metrics | **None documented** |

#### `Falilou-MFD/ClusterApp`

| Field | Value |
|---|---|
| Title | ClusterApp |
| Created | 2026-01-02 |
| SDK | Gradio 6.2.0 |
| License | **None** |
| Files | `app.py`, `Live_20210128.csv`, `scaler.joblib`, `type.joblib` |
| Task | Cluster Facebook Live Sellers data |
| Inputs | CSV file, number of clusters (K = 2–10) |
| Outputs | PCA scatter plot, cluster distribution table, silhouette score, filtered table |
| Model | KMeans + PCA, silhouette evaluation |
| Documentation | **Default template only** |
| Metrics | Silhouette score computed at runtime (not a documented benchmark) |

### 8.3 Documentation quality

| Criterion | Finding |
|---|---|
| Model card | None — no model is published |
| Dataset card | None — no dataset is published |
| Space README | Default template + YAML metadata only |
| Purpose statement | Absent (except in-app titles) |
| Data provenance | Absent |
| Evaluation | Absent |
| Limitations / ethics | Absent |
| Reproducibility | Partial: `app.py`, `requirements.txt`, serialized models present |
| Language | French comments and UI labels, English titles |

### 8.4 Potential portfolio candidates

| Candidate | Recommendation |
|---|---|
| `selling-price-prediction` | **Include** in Data Lab (regression demo) |
| `Etat-voiture` | **Include** in Data Lab (classification demo) |
| `Student_Performance` | **Include** in Data Lab (regression + batch) |
| `ClusterApp` | **Include** in Data Lab (unsupervised + visualization) |
| Models / datasets | **Nothing to include** — none published |

> Important: these Spaces demonstrate a **workflow**, not validated model quality. The portfolio should say "demonstration" and "experiment", never "performant model" or a specific accuracy.

---

## 9. Gaps between the public profiles and the validated project list

| Validated project | Public evidence | Gap |
|---|---|---|
| SangConnect | Repository | Award, team, personal code scope |
| COVID-19 dashboard | Public GitHub V2 branch + live Shiny demo (owner-supplied, 2026-12-29) | V2 README/app reviewed read-only; 14 live-demo captures added; default branch on GitHub was `master` (V1) while the up-to-date code was on branch `V2` |
| Woyofal Xam Xam | `Projet_DevOPS_L3` | README, screenshot, tariff source, disclaimer |
| Hifz | Public repository + local Flutter web build (follow-up) | Owner confirmation of updated MVP scope/captions; no mobile release |
| Pass'Tranquille | `PassTranquille_Dakar_JOJ2026` + 14 local demo captures (OSM basemap) | Owner sign-off on contribution/status wording; non-official data/no live demo |
| TAM | Public repository + local demo run (follow-up) | Owner confirmation of association naming/scope, contribution/role and public status |
| Professional experience (anonymized) | **None (by design)** | Confirmed responsibilities, non-identifying tools |
| SAR — Business Intelligence | **None** | Owner-stated facts only; no public artifact |
| Data Lab | 4 Hugging Face Spaces | ECG moved out to its own entry (ADR-024); metrics and dataset provenance still undocumented for the Spaces |
| ECG | Public GitHub V2 branch + executed Colab notebook + verified results/model card/report | Owner sign-off on copy/year/contribution and 6 result figures; raw dataset not versioned (CC BY 4.0 source) |
| Research interests | None | Courses, readings, direction (no publications) |

**At the time of the initial audit, five of eight entries had no public evidence.** After the 2026-12-29 follow-up, Hifz, Pass'Tranquille and TAM have public repositories, and the owner supplied the COVID-19 dashboard’s public V2 repository and live Shiny demo. On 2026-12-30 the owner supplied the ECG V2 branch/Colab notebook with verified artifacts. Both professional experiences and research still have no public artifact (research intentionally has no publications). The portfolio relies on owner-confirmed descriptions for those, with explicit status and limits.

---

## 10. Recommendations (no changes applied)

### Content

1. **Lead with 3 featured projects:** SangConnect, Woyofal, Data Lab. Pass'Tranquille is now included as a non-featured course project (owner approved addition; wording pending final sign-off). TAM, Hifz and ECG are also non-featured entries.
2. **Keep the two professional experiences distinct** from projects: SAR as a named 1-month BI immersion; the 2026 experience as an anonymized Data & Reporting contribution.
3. **Rename "ML" references in Woyofal** to "rule-based recommendation".
4. **Never display ECG expected accuracy.** Publish only V2 measured results with their baselines and limits, and keep the research-demonstrator notice.
5. **Group the four Spaces under Data Lab**, not as four separate projects; ECG is a separate V2 entry.
6. **Add a confidentiality notice** to the anonymized experience and keep it short; SAR can be named but must stay framed as an immersion.
7. **State "no publications"** implicitly by presenting research as interests.

### Repository hygiene (owner action, not performed)

1. Rotate and remove `twitter_bot/.env` from history.
2. Remove `Back/.venv`, `ges_abs_ret/venv`, `ges_abs_ret/app.db`, `__pycache__` folders.
3. Move `projet_fin` secrets to environment variables; restrict CORS.
4. Add root READMEs to `Projet_DevOPS_L3`, `projet_fin`, `Back`, `Front_RH`, `Sante_Front`.
5. Add LICENSE files where reuse is intended.
6. Add descriptions and topics to the 4 flagship repositories.
7. Add screenshots (with mock data) to SangConnect and Woyofal when available (SangConnect, Woyofal, the COVID-19 Shiny demo and the ECG V2 result figures are now populated).

### Profile

1. Set a display name and a short bio on GitHub.
2. Pin the 3–4 flagship repositories.
3. Reduce the profile README badge list to technologies actually demonstrated.

---

## 11. Audit limitations

- GitHub REST API was used **unauthenticated**; only public resources were visible.
- No commit-level authorship analysis was performed (contribution percentages cannot be inferred).
- For the original 2026-12-07 audit, no repository was cloned, built, or executed, and no live application was tested. The 2026-12-29 follow-up (see §12) used temporary local clones/runs only; the 2026-12-30 ECG V2 follow-up (see §13) used the public GitHub API/raw files downloaded to a temporary folder and did not execute the model; the 2026-12-30 Chatbot-Gouvernement and 2026-12-31 Woyofal follow-ups (see §14–15) used temporary clones, local runs and simulated/demo data; no public repository was modified.
- Screenshots were initially inferred from file names/README references, not visually reviewed; the follow-up inspected/captured local runs, repository captures and the public Shiny demo.
- Award claims could not be verified.
- Hugging Face Spaces were inspected through metadata and source files, not executed.
- Space usage metrics (visits, likes) were not analyzed beyond the public likes count (0 for all).

---

## 12. Follow-up inspection — 2026-12-29 (read-only)

Triggered by the owner's request for interactive previews or screenshot fallbacks. Public repositories were cloned to temporary directories, and some were run locally for screenshots. **No public repository, Space, model, dataset or profile was modified.** No credential values were copied into the portfolio or docs.

| Repository | What was inspected / run | Portfolio outcome |
|---|---|---|
| `SangConnect_bis` | Repository referenced by the updated portfolio link; local setup notes (`COMPTES_TEST.md` present); isolated local PostgreSQL + app run with synthetic demo accounts/donors; 15 captures | Link updated from `SangConnect` to `SangConnect_bis`; 15 local-app screenshots with synthetic demo accounts/data and simulated SMS (bank map basemap loaded). `COMPTES_TEST.md` flagged for credential hygiene (SEC-12), not modified. |
| `PassTranquille_Dakar_JOJ2026` | README, `docs/captures/` images, Docker setup; isolated local stack with generated/illustrative demo dataset 2026.12-demo.1 and verified OpenStreetMap basemap tiles; 14 captures | Added as a non-featured course project on an unofficial demonstration network with generated/illustrative data; 14 local captures covering desktop, mobile, route details, layers, error/service states and method footer; no operational use or public deployment. Contribution wording drafted from repo evidence (RAPTOR engine, FastAPI, PostgreSQL/PostGIS, React) pending owner sign-off. |
| `Hifz` | Source inspection and temporary local Flutter web build with bundled corpus; 12 captures | Hifz entry updated to current MVP scope (library, reading, guided sessions, evaluation, tracking; no audio/sync/group modes). Local web build cannot yet save a passage; no mobile release. 12 portrait captures pending owner sign-off. |
| `TAM` | Source inspection and isolated temporary local run (PostgreSQL + Keycloak + backend + built Angular frontend) with demo seed data; 15 captures including a low-privilege access-denied state | Added as a non-featured prototype in development (Angular, Spring Boot, PostgreSQL, Keycloak), no public deployment; 15 captures from the local demo run. Association naming/scope, role/contribution and status wording need owner confirmation. A tracked `.env` file was observed and flagged (SEC-11); contents not copied or disclosed. |
| `Covid_dashboard` (V2) | Owner-supplied public repository and live Shiny demo inspected read-only: branch `V2` README, `app.R`, `R/data.R` and live app captured; 14 screenshots covering overview, smoothing/filters, data table/search, country and continent maps with tooltips, and cross analyses | Added GitHub and external Shiny demo links; aligned approach/stack/limitations with V2 (5 views, shiny/shinydashboard/dplyr/ggplot2/plotly/DT, historical data ending 12/06/2022, 122 countries after cleaning); 14-capture public-demo gallery with historical project-data note; no iframe configured. |

Notes:

- The temporary runs were local only; temporary containers/networks and processes were used for verification and are not part of the portfolio deployment.
- Hifz web build payload is large (~51 MB) and persistence is incomplete, so no live Hifz demo was integrated; screenshots were chosen instead.
- No public deployment exists yet for SangConnect, Pass'Tranquille, Hifz or TAM; interactive demo iframe support remains unconfigured (ADR-019).
- The Pass'Tranquille repository's README/code should be re-checked by the owner for the exact contribution wording; all new entries remain pending final owner sign-off (ADR-022).

---

## 13. Follow-up inspection — 2026-12-30 (`projet_ecg` V2, read-only)

The owner supplied `https://github.com/Falilou-MFD/projet_ecg` and the V2 Colab notebook (`https://colab.research.google.com/github/Falilou-MFD/projet_ecg/blob/V2/ecg_projet_complet.ipynb`). Branch `V2` (commit `cd8dfc0475b985b48bfe3ea12c8fb6d8a6f9a264`, 2026-12-30) was inspected read-only via the GitHub API/raw files and downloaded into a temporary folder. `master` remained at the V1 commit `35c15ab`; it was not modified. No repository, Space, model, dataset or profile was changed.

| Area | Verified V2 evidence | Portfolio outcome |
|---|---|---|
| Repository tree | 53 files: code (`config.py`, `data.py`, `preprocessing.py`, `model.py`, `train.py`, `evaluate.py`, `predict.py`, `explain.py`, `utils.py`), split manifests, executed notebook (23 cells, 12 executed code cells, 8 image outputs), `models/ecg_classifier.keras` (~44 MB), `results/` (metrics, reports, predictions, 7 figures), `docs/`, tests, `MODEL_CARD.md`, `LICENSE` | Confirms a complete V2 research demonstrator, unlike the V1 7-file repository; raw images are absent as documented (`Datasets_ECG/raw` is not versioned) |
| Dataset and splits | `Datasets_ECG/splits/split_summary.json`: 928 raw files → 437 exact duplicates excluded → 491 unique images; class counts Normal 142, IDM 30, Antecedent_IDM 86, Arythmie 233; stratified split 350/70/71 (seed 42) | Entry states dataset provenance (Khan, Hussain & Malik 2021; CC BY 4.0; DOI `10.17632/gwbz3fsgp8.2`) and split figures; no raw images published |
| Verified metrics | `results/test_metrics.json`: 71 test images; accuracy 0.5775 (95% CI [0.4648; 0.6901]); balanced accuracy 0.5515; macro-F1 0.5399; weighted-F1 0.5979; macro-AUROC 0.8617; per-class support Normal 20, IDM 4, Antecedent_IDM 13, Arythmie 34; calibration ECE 0.1323 → 0.1418 (T = 0.8004); abstention threshold 0.60 accepts 23/71 (32.4%) at 87.0% accuracy; baselines majority 47.9% accuracy and logistic regression 32×32 67.6% accuracy | Entry reports 57.7% accuracy, 55.2% balanced accuracy, 0.540 macro-F1, 0.862 macro-AUROC, the logistic-regression comparison, abstention trade-off and explicit limits; no V1 30.71% metric and no expected range reused |
| V1 audit | `docs/AUDIT_V1.md`, `docs/v1_leakage_analysis.json`, `README.md`: V1 had a scaling bug, wrong clinical taxonomy (MI translated as “Myocardite”) and duplicate leakage (78/140 = 55.7% of V1 test images had an exact duplicate in train); V1 predicted all test images as one class | V2 entry uses corrected classes Normal, IDM, Antecedent_IDM, Arythmie and does not repeat V1 labels or metrics |
| Result figures | Downloaded 6 figures from `results/` (training curves, confusion matrix, ROC curves, calibration curve, Grad-CAM examples, prediction/abstention) into `public/assets/projects/ecg/`; visually checked | 6-capture ECG gallery with FR/EN alt/captions and provenance note; raises total to 6 galleries / 76 captures |
| Security / licensing | MIT licence for code; source dataset CC BY 4.0 attribution required and retained in README/entry; model card and README repeat non-medical-device disclaimer; no credentials observed in inspected V2 files | Entry retains research-demonstrator / not-a-medical-device notice, dataset citation and limits; no repository changes made |

**Portfolio decision:** added ECG as a non-featured academic entry (`/fr/projects/ecg/`, `/en/projects/ecg/`) with links to GitHub V2 and the Colab notebook, six result figures and owner-sign-off pending (ADR-024). Data Lab no longer links to `projet_ecg`. The owner's Colab URL was verified as the V2 notebook link.

---

## 14. Follow-up inspection — 2026-12-30 (`Chatbot-Gouvernement`, read-only)

The owner asked to add `https://github.com/Falilou-MFD/Chatbot-Gouvernement` as a non-featured project with many truthful screenshots, including simulated questions such as “Quelles sont les décisions du Conseil des ministres du 7 janvier 2026 ?”. The repository was inspected read-only (branch `main`, HEAD `d3fcd6c`, created/pushed 2026-12-30; all 3 commits by Mouhamadou Falilou DIAGNE). All 9 corpus PDFs were extracted page-by-page to temporary text files for verification; the source repository was not modified (ADR-008).

| Area | Verified evidence | Portfolio outcome |
|---|---|---|
| Repository metadata | Public repository, default branch `main`, HEAD `d3fcd6c`; 3 commits all by the owner; no declared licence; no homepage or online demo URL | Entry states personal project, GitHub-only link, no online demo and no explicit licence to date; no production-readiness claim |
| Corpus | 9 PDFs in `Gouvernement-Senegal/Donnees/` — 8 Council of Ministers communiqués (November 2025 – January 2026) and the public note on the 2026 budget — 95 pages total; extracted page-by-page (9 PDFs / 95 pages verified) | Entry states 9 PDFs / 95 pages and the corpus composition; gallery answers reference verified passages/pages from the extracted PDFs |
| Backend | FastAPI modular backend; PyMuPDF ingestion with header/footer cleanup, recursive chunking (300 words, 45-word overlap) and metadata enrichment; `gemini-embedding-001` embeddings in FAISS `IndexFlatIP` cosine + BM25 fused by RRF; relevance threshold (`MIN_RELEVANCE_SCORE=0.74`); `gemini-2.5-flash` generation at temperature 0 with `[n]` citations; in-memory multi-turn history with TTL and heuristic rewrite; SSE events `sources`/`token`/`done`/`error` | Entry approach/stack reflect these verified components; no claim of deployed production service or measured performance |
| Frontend and operations | React 19 / TypeScript / Vite frontend with Markdown rendering (`rehype-sanitize`), suggested questions, stop/new-conversation controls, `/ready` status badge, responsive layout; Docker Compose (non-root API + nginx) and GitHub Actions CI | Entry stack/approach reflect frontend and Docker/CI; 20 captures include desktop/mobile layouts, source cards, refusal and multi-turn follow-up |
| Evaluation and tests | `eval/golden_set.json` contains 14 reference questions + 3 out-of-domain questions; README documents a Recall@k/MRR retrieval harness and 50 tests (static count found 55 test functions; no exact test count published); no results file with numerical Recall@k/MRR was found in the repository | Entry states the evaluation harness and 14+3 set without publishing exact test count or any numerical retrieval score; states no numerical evaluation results are published to date |
| Simulated-demo captures | No Gemini API key was available (`GOOGLE_API_KEY`/`GEMINI_API_KEY` unset). The built React frontend was run locally against a temporary `demo-server.mjs` on `http://127.0.0.1:5180` serving deterministic SSE answers grounded in the extracted PDF text, conversation IDs, multi-turn follow-up, refusal and simulated relevance scores. 20 screenshots were captured with headless Chromium and visually reviewed, then copied to `public/assets/projects/chatbot-gouvernement/` | Gallery note, entry notice, limitations and all 20 captions explicitly label captures as demonstrations from a local simulated demo backend without Gemini API key, with answers/sources built from the 9 corpus PDFs and simulated relevance scores; no real RAG/LLM output is claimed |

**Portfolio decision:** added Chatbot-Gouvernement as a non-featured prototype entry (`/fr/projects/chatbot-gouvernement/`, `/en/projects/chatbot-gouvernement/`) with a 20-capture landscape gallery and explicit simulated-demo/no-affiliation disclosure; owner sign-off pending (ADR-025). Catalog counts became 12 entries / 37 pages / 7 galleries / 96 captures. The local demo frontend/server and extracted PDF text remain temporary verification artifacts outside the repository.

---

## 15. Follow-up inspection — 2026-12-31 (`Projet_DevOPS_L3` Woyofal Xam Xam, read-only)

The owner asked to capture and add `https://github.com/Falilou-MFD/Projet_DevOPS_L3` (Woyofal Xam Xam). The project was already a featured entry in the portfolio. The repository was cloned to a temporary folder and inspected/run read-only: default branch `travail-final`, HEAD `92f367d` (2026-12-31 09:39 UTC, “Corrige l'application et le deploiement DevOps”, authored by Mouhamadou Falilou DIAGNE). No public repository was modified (ADR-008), and no credential value was copied into the portfolio or docs.

| Area | Verified evidence | Portfolio outcome |
|---|---|---|
| Repository | README and `AUDIT.md` describe the React 18 frontend, Django 5.2 / DRF / SimpleJWT API, PostgreSQL 15, Nginx, Gunicorn, Docker Compose, Kubernetes manifests and CI workflows; `AUDIT.md` documents corrections to API routes, hardcoded frontend URL, missing migrations/tariff seed, bracket calculation, recommendation persistence and deployment configuration, plus residual secret-rotation/TLS/image-push actions | Existing Woyofal entry copy, stack, limitations (`academic` + `prototype`), GitHub link and SENELEC non-affiliation notice retained unchanged; no production-readiness, accuracy or new metric claim added |
| Local run | An isolated `woyofal-capture` Docker Compose project was started on dedicated ports (frontend 3100, backend 8100, PostgreSQL 55432) with a fresh database volume and temporary local secrets; health endpoints `/api/health/` and `/api/health/ready/` returned OK | Captures come from a local Docker Compose run, not a public deployment; no iframe/demo URL configured |
| Demo accounts and data | Synthetic accounts (`demo_particulier`, `demo_commercial`, `demo_industriel`) were created through the public API on the fresh demo database with demo purchases; the historical tariff grid from repository migrations remains obsolete and the recommendation module remains rule-based, not a trained model | 14 captures cover login/register desktop and mobile, simulation empty state, 50,000 and 17,032 FCFA individual results, commercial 10,000 FCFA, industrial 30,000 FCFA, insufficient-amount validation, three-purchase history and three profile recommendations; FR/EN gallery note documents local Docker Compose provenance, synthetic accounts, demo database, obsolete historical grid and non-affiliation |
| Security / hygiene | `AUDIT.md` notes historical committed secrets and residual rotation actions; only the public files were reviewed, and no secret values were copied or rendered | No credentials published; owner should complete secret rotation and history cleanup before any public reuse of the repository |

**Portfolio decision:** added a 14-capture landscape gallery to the existing Woyofal Xam Xam entry (`/fr/projects/woyofal-xam-xam/`, `/en/projects/woyofal-xam-xam/`) under `public/assets/projects/woyofal-xam-xam/`, with localized alt/captions and a provenance note stating local Docker Compose demo database, synthetic accounts, obsolete historical tariff grid and non-affiliation with SENELEC; owner sign-off pending (ADR-026). Catalog counts became 12 entries / 37 pages / 8 galleries / 110 captures (16 FR/EN gallery pages). The temporary clone, isolated containers, demo database and capture scripts remain outside the portfolio repository.

---

## 16. Follow-up inspection — 2026-12-31 (Data Lab: six GitHub repositories and four Hugging Face Spaces, read-only)

The owner asked to enrich Data Lab with the six ML repositories, a Colab notebook/link for each workflow, public Gradio links where possible and truthful screenshots. All six repositories were cloned into a temporary folder outside the portfolio and inspected read-only; the four existing Hugging Face Spaces were opened and tested in the browser. No repository, Space, model, dataset or profile was modified and no credential/token was available or used (ADR-008).

### GitHub repositories inspected

| Repository | Verified evidence | Limits / findings | Portfolio outcome |
|---|---|---|---|
| `facebook_live_sellers` (branch `ALL`, HEAD `86c62135421d6ff0236e0c6c8f0a0426ad000ee4`) | `Live_20210128.csv` 7,050 rows × 16 columns → 10 variables after dropping identifiers/dates; `Examen_Mouhamadou_Falilou_DIAGNE.ipynb` (and `_vf` variant) encode `status_type`, standardize, PCA 2 components 53.81 % variance, KMeans k=7 silhouette 0.55 (0.58 in `_vf`); serialized `scaler.joblib`, `status_type.joblib`, `type.joblib`; a Gradio app with `.gradio/certificate.pem` | Random initialization not fixed in source; no LICENSE file; demo Space trains on full standardized features, not PCA 2D | GitHub + Colab notebook + existing ClusterApp Space; source results and live Space silhouette 0.7141 for K=6 documented separately |
| `ML_diabetes` | `diabetes_data_upload.csv` 520 rows × 17 columns; source notebooks `Devoir_ML.ipynb` and `Devoir_ML_Falilou.ipynb`; 80/10/10 split, 52 validation examples; encoded categoricals and `StandardScaler` fitted on full data before split; KNN accuracy 0.8846, logistic regression 0.9231, SVM RBF 1.0000 (accuracy and F1 micro) | Preprocessing leakage; only 52 validation examples, no full test evaluation; no LICENSE file; not a medical device | GitHub + Colab notebook; limitations explicit; no Space |
| `Clustering_Wheat_seeds` | `wheat_seeds_dataset.csv` 199 rows × 7 features; `Kmeans_On_Wheat_Seeds_Dataset__.ipynb`: no scaling, PCA 2 components 99.3 % variance, inertia elbow, KMeans k=3 silhouette 0.47 and k=6 0.38; `Gradipp.txt` generic Gradio script; `Clustering.pdf` | Random init not fixed; k=8 silhouette cell prints wrong variable; `Gradipp.txt` not deployed; no LICENSE file | GitHub + Colab notebook; source and seed-42 reference values (0.48/0.39) labelled; no Space |
| `PCA_raisin` | `Raisin_Dataset.xlsx` 900 rows × 8 columns (7 morphological features + Class; Kecimen/Besni); notebooks `PCA_On_Raisin_Dataset.ipynb` and `-Copy1.ipynb`; source cites UCI dataset 850; L2 row-wise normalization then PCA 2 components 99.88 % variance (PC1 96.40 %, PC2 3.48 %); manual covariance/eigen implementation compared with sklearn | No LICENSE file; dataset licence not documented in repo; descriptive only | GitHub + Colab notebook; UCI source and licence limitation stated; no Space |
| `Students-Performance` | `Student_Performance.csv` 10,000 rows × 6 columns; `TP2_Falilou_Students.ipynb`: encoded activity, scaling before split, validation R² 0.9892 (linear/Ridge/Lasso) and 0.9879 (random forest/XGBoost); `Reg_Multiple_Linear_Ridge_Lasso.ipynb` with `Car_dataset.csv` 5,861 rows × 6 columns, median outlier replacement before split, validation R² 0.5796 (linear/Ridge/Lasso) and 0.7967 (random forest) | Preprocessing leakage; high scores not external validation; no LICENSE file; adapted car-price notebook with seed 42 gives R² 0.7893 for random forest due library/seed variation | GitHub + two Colab notebooks; two existing Spaces linked with status notes (`Student_Performance` error on prediction; `selling-price-prediction` sleeping under free CPU quota) |
| `ML_car_telephone` | `Car_Data.csv` 5,507 rows × 6 columns; `TP1_Falilou_Cars.ipynb` derives Quartier/Region, drops Adresse/Region, IQR k=3 filtering leaves 5,341 rows; validation XGBoost accuracy 0.8652 / F1 Venant class 0.8741 (adapted seed-42 reference: 0.8633/0.8730); `Telephone_data.csv` 3,253 rows × 7 columns; `Clas_Log_Reg_SVM.ipynb` detects 1,056 duplicate rows without removing them, IQR k=3 filtering leaves 2,176 rows, validation SVM accuracy/F1 micro 0.8349 (KNN 0.8303, logistic regression 0.7110) | Preprocessing before split; source has gaps between grid-best and final model parameters (e.g. logistic C=0.01 vs grid 0.001, SVM C=1000 vs grid 100); no LICENSE file; no Space for phones | GitHub + two Colab notebooks; existing `Etat-voiture` Space linked with error-on-prediction note (source inspection indicates missing `numpy` import and missing return in `Pred_func`; not modified) |

### Hugging Face Spaces verified in the browser

| Space | Live verification | Source/README evidence | Portfolio outcome |
|---|---|---|---|
| `ClusterApp` | Opened public Space; clicking CLUSTERING with default K=6 displayed a PCA scatter plot colored by clusters and silhouette **0.7141**; capture saved | Clones Facebook dataset/scaler/type encoder; no licence declaration in README | Linked as working public demo with capture; result 0.7141 for K=6 stated separately from source PCA notebook's 0.55 |
| `Student_Performance` | Page loaded; valid form submission returned `Erreur`; source inspection indicates missing `numpy` import | Apache-2.0 declared in README | Linked with error-during-verification note; no claim it works; not modified |
| `Etat-voiture` | Page loaded; valid form submission returned `Erreur`; source inspection indicates missing `numpy` import and missing return in `Pred_func` | Apache-2.0 declared in README | Linked with error-during-verification note; no claim it works; not modified |
| `selling-price-prediction` | Status `SLEEPING`; direct URL returned 403; restart page reported free `cpu-basic` quota limit reached; not woken to avoid pausing another Space | Apache-2.0 declared in README | Linked with sleeping/free-CPU-quota note; no claim it works; not modified |

### Notebooks, gallery and portfolio decision

- Added eight Colab-ready notebooks under `notebooks/data-lab/` (Facebook, diabetes, wheat seeds, raisin PCA, student performance, car price, car condition, phone condition) that clone the source repositories read-only and document verified results and limits. All eight were executed successfully in a temporary folder outside the portfolio repository.
- Added a six-card `labs` section and a 10-capture landscape gallery under `public/assets/projects/data-lab/`: one public ClusterApp capture and nine graphical outputs from source notebooks. The gallery note labels the ClusterApp capture and the source-notebook outputs, and states that repositories and Spaces were not modified.
- Extended `scripts/check.mjs` and unit/functional tests for lab cards, HTTPS/localized links, Colab URLs, explicit limitations and provenance. Unit/integration/functional tests now total 23.
- Catalog counts became 12 entries / 37 pages / 9 galleries / 120 captures (18 FR/EN gallery pages). No new Hugging Face Space was published because there were no write credentials and ADR-008 forbids modifying existing Spaces; no fake Gradio link was added. Owner sign-off pending (ADR-027).
