# REPOSITORY AUDIT — GitHub & Hugging Face

| Field | Value |
|---|---|
| Audit date | 2026-12-07 |
| Profiles | [github.com/Falilou-MFD](https://github.com/Falilou-MFD) · [huggingface.co/Falilou-MFD](https://huggingface.co/Falilou-MFD) |
| Method | Public REST APIs, raw README files, repository file trees, language statistics, Space metadata and source files |
| Mutations | **None.** No repository, Space, dataset or profile was modified |
| Scope limits | Public data only; no private repositories; no build, test or runtime execution; no award verification |
| Update note | 2026-12-07 — professional experiences added to the portfolio scope; no new public artifact exists for them, so this audit is unchanged |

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

Present the **8 validated entries**, with 4–6 technical project cards and a separate Experience section. The strongest technical evidence is `SangConnect` (project quality), `PassTranquille` (architecture and README), `Projet_DevOPS_L3`/Woyofal (full-stack + DevOps), and the four Hugging Face Spaces (grouped under Data Lab). The strongest academic/health narrative is the COVID-19 dashboard (no public evidence) and the ECG project (public but without measured results). The two professional experiences have **no public evidence by design**: SAR is owner-stated and publishable at organization level; the 2026 experience is confidential.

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
| Portfolio suitability | **High as an optional project** |

**Strengths**

- Strongest architecture documentation of all repositories.
- Combines graph algorithms, geospatial data, a prediction model and an interactive map.
- Concrete figures in README: 136 stops, 22 routes, 1000+ trips, 5000+ edges — **these are project data claims, not verified independently**.
- Includes a visual preview asset.

**Weaknesses / risks**

- Not in the owner's validated list of 7.
- Data provenance is not documented (official DDD network? OpenStreetMap? synthetic?). Do not present the figures as official.
- `traffic_model.pkl` is committed; training script and evaluation are not in the repository.
- `__pycache__` committed.
- No description, no license, no live demo.
- Hackathon/competition context unknown.

**Verdict:** Propose as an additional project. Requires data provenance and context confirmation.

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

**Verdict:** Include only as an **academic learning project**, with no performance claim. Do not use in a "health AI" claim without a documented evaluation.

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
| COVID-19 dashboard | **None** | Repository, screenshots, data source, features |
| Woyofal Xam Xam | `Projet_DevOPS_L3` | README, screenshot, tariff source, disclaimer |
| Hifz | **None** | Purpose, features, progress, screenshots |
| Professional experience (anonymized) | **None (by design)** | Confirmed responsibilities, non-identifying tools |
| SAR — Business Intelligence | **None** | Owner-stated facts only; no public artifact |
| Data Lab | 4 Spaces + `projet_ecg` | Metrics, dataset provenance, docs |
| Research interests | None | Courses, readings, direction (no publications) |

**Five of eight entries have no public evidence.** The portfolio will therefore rely on owner-validated descriptions for those, which is acceptable if the status and limits are explicit.

---

## 10. Recommendations (no changes applied)

### Content

1. **Lead with 3 projects:** SangConnect, Woyofal, Data Lab. Add Pass'Tranquille as a fourth if the owner approves.
2. **Keep the two professional experiences distinct** from projects: SAR as a named 1-month BI immersion; the 2026 experience as an anonymized Data & Reporting contribution.
3. **Rename "ML" references in Woyofal** to "rule-based recommendation".
4. **Never display ECG expected accuracy.** Describe the method and the academic context.
5. **Group the four Spaces under Data Lab**, not as four separate projects.
6. **Add a confidentiality notice** to the anonymized experience and keep it short; SAR can be named but must stay framed as an immersion.
7. **State "no publications"** implicitly by presenting research as interests.

### Repository hygiene (owner action, not performed)

1. Rotate and remove `twitter_bot/.env` from history.
2. Remove `Back/.venv`, `ges_abs_ret/venv`, `ges_abs_ret/app.db`, `__pycache__` folders.
3. Move `projet_fin` secrets to environment variables; restrict CORS.
4. Add root READMEs to `Projet_DevOPS_L3`, `projet_fin`, `Back`, `Front_RH`, `Sante_Front`.
5. Add LICENSE files where reuse is intended.
6. Add descriptions and topics to the 4 flagship repositories.
7. Add screenshots (with mock data) to SangConnect, Woyofal, and the COVID dashboard when available.

### Profile

1. Set a display name and a short bio on GitHub.
2. Pin the 3–4 flagship repositories.
3. Reduce the profile README badge list to technologies actually demonstrated.

---

## 11. Audit limitations

- GitHub REST API was used **unauthenticated**; only public resources were visible.
- No commit-level authorship analysis was performed (contribution percentages cannot be inferred).
- No repository was cloned, built, or executed.
- No live application was tested.
- Screenshots were inferred from file names/README references, not visually reviewed.
- Award claims could not be verified.
- Hugging Face Spaces were inspected through metadata and source files, not executed.
- Space usage metrics (visits, likes) were not analyzed beyond the public likes count (0 for all).
