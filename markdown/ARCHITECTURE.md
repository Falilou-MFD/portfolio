# ARCHITECTURE — Static bilingual portfolio

| Field | Value |
|---|---|
| Document status | **Implemented v0.8 — React SSR static generator, nine media galleries, Data Lab enrichment, ECG V2 and Chatbot-Gouvernement entries; owner review pending** |
| Last updated | 2026-12-31 |
| Technical stack | React 19 (`react-dom/server`) → static HTML in `dist/` |
| Source of truth | `content/site.mjs` |
| Deployment | Static hosting; Netlify temporary staging, Vercel final target (ADR-020 proposed) |

---

## 1. Principles

1. **Content is the source of truth.** All editorial facts, UI strings, education, skills and entries live in `content/site.mjs`.
2. **One record, two languages.** Every entry contains `fr` and `en` blocks; the check script rejects key drift.
3. **Static-first.** The site has twelve curated entries and no runtime data. It is generated to plain HTML/CSS/JS.
4. **No client router.** Every route is a real HTML file, so deep links, SEO and `file://` previews work without JavaScript.
5. **Confidentiality is a field.** The March–December 2026 experience is flagged `confidential` and rendered with a restricted notice.
6. **Evidence before presentation.** No metric, screenshot or technology is published unless verified, owner-confirmed or explicitly limited. Screenshot captions state whether images come from a local run, repository capture or demo dataset.
7. **Progressive enhancement.** Navigation, content, first gallery image and CV print work without JavaScript; JavaScript adds theme, filters, gallery switching/lightbox, click-to-load demos and mailto composition.

---

## 2. Site map

```
/                                  root language redirect
├── /fr/                           French home
├── /en/                           English home
├── /fr/projects/                  project index (8 projects)
│   ├── /fr/projects/sangconnect/
│   ├── /fr/projects/woyofal-xam-xam/
│   ├── /fr/projects/data-lab/
│   ├── /fr/projects/covid-19-dashboard/
│   ├── /fr/projects/hifz/
│   ├── /fr/projects/pass-tranquille/
│   ├── /fr/projects/tam/
│   └── /fr/projects/ecg/
├── /fr/experience/                experience index (2 entries)
│   ├── /fr/experience/professional-experience/   anonymized Mar–Dec 2026
│   └── /fr/experience/sar-business-intelligence/ SAR, Aug 2025
├── /fr/research/                  research interests
├── /fr/about/                     profile, education, skills, languages
├── /fr/contact/                   direct email, mailto form, profiles
├── /fr/cv/                        printable online CV + sanitized PDF download
└── /en/...                        English counterpart of every route
```

`src/routes.mjs` is the single route helper. Every internal link is generated relatively, so the same build works at a domain root or in a sub-directory. The build emits 37 HTML pages: 18 localized pages per language (7 index/static/CV pages + 11 project/experience detail pages; the research entry shares `/research/`), plus the root redirect.

---

## 3. Build pipeline

```
content/site.mjs
      │
      ├── src/routes.mjs        localized paths + relative links
      ├── src/components.mjs    React elements, pages, layout
      └── scripts/build.mjs     renderToStaticMarkup → dist/*.html
                                  copy public/ → dist/
                                  create dist/index.html redirect
      │
scripts/check.mjs               parity, links, headings, sensitive leaks, public PDF allowlist
scripts/serve.mjs               local static preview on :8080
```

### Modules

| File | Responsibility |
|---|---|
| `content/site.mjs` | Identity, profiles, UI dictionaries, filters, hero facts, education, skills, languages, twelve entries, media and optional demo metadata |
| `src/routes.mjs` | Route builders, `routeFor`, relative `href`, asset paths |
| `src/components.mjs` | Layout, header, footer, home, indexes, detail pages, project media/gallery/demo, research, CV, root redirect |
| `scripts/build.mjs` | Deletes `dist/`, copies `public/`, renders 37 HTML pages |
| `scripts/check.mjs` | Build verification; exits non-zero on failure (including media/caption/demo validation) |
| `scripts/serve.mjs` | Dependency-free static server for review |
| `public/assets/styles.css` | Design tokens, layout, components, gallery/lightbox, demo frame, dark mode, print |
| `public/assets/app.js` | Theme persistence, project filters, gallery/lightbox, click-to-load iframe demo, mailto form, CV print |
| `public/assets/projects/` | Project screenshots/result figures grouped by slug (Chatbot-Gouvernement, COVID-19, Data Lab, ECG, Hifz, Pass'Tranquille, SangConnect, TAM, Woyofal Xam Xam) |
| `notebooks/data-lab/` | Huit notebooks Google Colab d’adaptation des workflows Data Lab ; ils clonent les dépôts sources en lecture seule et ne sont pas copiés dans `dist/` |
| `public/assets/favicon.svg` | Site icon |

---

## 4. Content model (implemented)

Each entry is shaped roughly as:

```js
{
  slug: "stable-slug",
  type: "project" | "experience" | "research",
  order: 1,
  featured: true,
  status: ["award" | "prototype" | "academic" | "completed" |
           "in-progress" | "professional" | "confidential" | "research"],
  year: "2026" | null,
  period: "24 mars – 31 décembre 2026 (fin prévue)" | null,
  domain: "..." | null,
  tags: ["..."],
  filters: ["data", "ai", "health", "web", "mobile", "academic"],
  confidential: true | false,
  links: [{ label: "..." | { fr: "...", en: "..." }, url: "https://..." }],
  labs: [{
    key: "stable-key",
    title: "...",
    task: { fr: "...", en: "..." },
    method: { fr: "...", en: "..." },
    result: { fr: "...", en: "..." },
    note: { fr: "...", en: "..." } | undefined,
    links: [{ label: { fr: "...", en: "..." }, url: "https://...", note: { fr: "...", en: "..." } }]
  }] | undefined,
  notice: { fr: "...", en: "..." } | undefined,
  media: {
    layout: "landscape" | "portrait",
    note: { fr: "...", en: "..." },
    items: [{
      src: "projects/<slug>/<file>.png",
      alt: { fr: "...", en: "..." },
      caption: { fr: "...", en: "..." }
    }]
  } | undefined,
  demo: {
    embedUrl: "https://...",
    externalUrl: "https://...",
    title: { fr: "...", en: "..." },
    note: { fr: "...", en: "..." },
    dataNote: { fr: "...", en: "..." }
  } | undefined,
  fr: {
    title, tagline, summary,
    context: string | string[],
    contribution: string | string[],
    approach: string[],
    stack: string[],
    results: string | string[],
    limitations: string | string[]
  },
  en: { ...same keys... }
}
```

### Editorial rules enforced by review

- `contribution` is mandatory and specific.
- `results` is omitted when no measurement exists.
- `stack` is limited to verified or owner-confirmed tools.
- `links` are omitted when no safe public artifact exists.
- `confidential: true` renders a strict notice and forbids identifying details.
- Research entries are never rendered as shipped products or publications.
- Screenshots require FR/EN alt text, localized captions, a source/data note and a checked local asset; app captures must be labelled as synthetic/demo data where applicable.
- Optional demo URLs must use HTTPS, load only after an explicit click, and remain absent until an owner-authorized public app exists.
- No embedded artifact may expose confidential employer/client data or imply source-code concealment (client code is inspectable).

---

## 5. Localization

| Aspect | Implementation |
|---|---|
| Canonical source | French first; English adapted, same structure |
| Storage | Parallel `fr` / `en` keys in every entry and in `site.ui` |
| Routes | Prefix-based: `/fr/...`, `/en/...` |
| Root | `dist/index.html` redirects by `navigator.language`, with visible FR/EN links |
| Alternates | `hreflang="fr"`, `hreflang="en"`, `hreflang="x-default"` on every page |
| UI strings | One dictionary per language, identical keys |
| Verification | `scripts/check.mjs` rejects missing/extra keys and missing switches |

No silent fallback: a missing translation is treated as a build defect.

---

## 6. Accessibility and responsiveness

- Semantic landmarks: `header`, `nav`, `main#main`, `footer`, one `h1` per page.
- Skip link, visible focus ring, minimum 40–46 px interactive targets.
- Theme toggle exposes `aria-pressed`; filters expose `aria-pressed`; current nav uses `aria-current="page"`.
- Gallery thumbnails expose `aria-pressed`, captions are associated with images, arrows/zoom controls have localized labels, and the lightbox uses a native `<dialog>` with keyboard arrows and Escape; without JavaScript the first image/caption remains visible.
- Demo frames load only on button activation; the button carries localized labels and the iframe receives a title and `sandbox` attributes.
- Dark mode follows `prefers-color-scheme` unless the visitor chooses a stored theme.
- `prefers-reduced-motion` disables smooth scrolling.
- Responsive breakpoints: 1080, 900, 720, 520 px.
- Verified with no horizontal overflow at 320, 390, 768 and 1440 px on all 36 localized HTML pages (144 combinations); all 18 FR/EN gallery pages, dark mode and lightbox are covered.
- Lighthouse accessibility, best practices and SEO: 100/100/100 on the FR home and FR CV.

---

## 7. Test suite

| Command | Scope |
|---|---|
| `npm run test` | Build followed by 23 unit, integration and functional tests (Node test runner, no extra dependency) |
| `npm run test:preview` | Verifies `--preview` adds `noindex, nofollow` and the normal build removes it |
| `npm run test:load` | 10-second load test on the local server, 25 concurrent clients, thresholds on error rate and throughput |
| `npm run test:all` | Runs unit/integration/functional, preview and load checks |

The suite covers route helpers, bilingual content shape, confidentiality, generated page count, local assets, localized periods, download links, mailto form, PDF leaks, gallery markup/media metadata and caption/alt presence. The load test uses `fetch` against `scripts/serve.mjs` and reports p50/p95/p99 latency.

---

## 8. Security and privacy

| Risk | Control |
|---|---|
| Confidential 2026 experience | `confidential` flag, strict notice, no organization/project/data/identifier; only generic tools |
| Original CV PDFs | Kept private in `CV/`; never copied to `dist/` |
| Public CV PDFs | Only two sanitized PDFs generated from the HTML CV pages, allowlisted by filename |
| Personal phone/address | Not published |
| Third-party trademarks | Text only, no logos; Woyofal disclaimer |
| Contact form | No backend; builds a `mailto:` URL locally |
| Repository leaks | Audit remains internal; no risky repository linked |
| Project screenshots | Stored under `public/assets/projects/<slug>/`; local captures use synthetic/demo data and repo captures retain their provenance note |
| Demo embeds | Disabled by default (no `demo.embedUrl` configured); HTTPS-only, click-to-load, sandboxed iframe; no confidential data; client JS is inspectable, not a security boundary |
| Sensitive strings | `scripts/check.mjs` scans generated HTML for selected leaks |

`public/assets/cv/` contains only `CV_Mouhamadou_Falilou_DIAGNE_FR.pdf` and `CV_Mouhamadou_Falilou_DIAGNE_EN.pdf`. Do not add the original PDFs. Regenerate both files from `/fr/cv/` and `/en/cv/` with Chromium print-to-PDF after any CV content change.

---

## 9. Deployment architecture

`dist/` is a self-contained static site. Any static host can serve it (Netlify, Cloudflare Pages, GitHub Pages, Vercel static, an object bucket, or a traditional web server).

Requirements:

- serve `index.html` for directory routes;
- preserve UTF-8;
- serve PDFs as `application/pdf`;
- no server-side runtime;
- no environment variables.

The build copies `public/assets/cv/*.pdf` into `dist/`. `.gitignore` keeps the private `CV/` directory ignored while explicitly allowing the two sanitized public PDFs.

The owner has selected **Vercel** for the final deployment (ADR-020). Netlify is used only for the temporary protected staging test. The final domain and deployment authorization remain owner decisions.

---

## 10. Staging recommendation

For temporary review before the final release, use a separate branch and a preview deployment:

1. Push a `staging` branch from the reviewed commit.
2. Configure the provider with `npm run build:preview` and publish directory `dist/`.
3. Add HTTP basic auth (Netlify password protection or equivalent) and share the URL only with selected reviewers.
4. The `--preview` flag adds `noindex, nofollow` to every page, so staging is not indexed.
5. Collect feedback, apply fixes on `staging`, then merge to `master` and deploy with the normal `npm run build`.

The `staging` branch and `netlify.toml` were created on 2026-12-15 and the owner pushed the branch. The Netlify deployment is temporary; final hosting will move to Vercel.

---

## 11. Open architectural questions

1. Final domain and explicit production deployment authorization on Vercel.
2. Final owner sign-off on FR/EN copy and the anonymized experience.
3. Owner sign-off on the Pass'Tranquille, TAM, updated Hifz, ECG V2 and Chatbot-Gouvernement contributions/status wording (ECG year omitted; Chatbot-Gouvernement simulated-demo disclosure; optional homepage/CV featuring pending), the 14-capture Woyofal Xam Xam local demo gallery and its provenance note, and the Data Lab enrichment (eight workflow cards, one per workflow, eight Colab notebooks, four Hugging Face Space status notes, results/limits and 10-capture gallery; ADR-027).
4. Whether a public demo deployment is authorized for any project (none configured yet).
5. Whether optional projects (`Sante_Front`, `projet_fin`) should be added later.

---

## 12. Project media and interactive demos

Implemented per the media system and ADR-019/ADR-021:

- A `media` block on selected entries carries `layout` (`landscape` or `portrait`), provenance note and a list of localized screenshots (path, alt, caption). The build renders a gallery above the entry body, with first-image/no-JS fallback and JS-enhanced switching, thumbnails, arrows, counter and native `<dialog>` lightbox.
- Current galleries (9 galleries, 120 captures total): Woyofal Xam Xam (14 local captures from a Docker Compose run with a demo PostgreSQL database, synthetic accounts, historical obsolete tariff grid and explicit non-affiliation), Chatbot-Gouvernement (20 local captures of the React interface against a simulated demo backend with no Gemini API key: answers and sources built from the 9 corpus PDFs, simulated relevance scores, explicitly labelled demonstrations), COVID-19 dashboard (14 captures of the live public Shiny demo, historical project dataset of Our World in Data type ending 12/06/2022), Data Lab (10 captures: verified public Hugging Face ClusterApp demo and graphical outputs from source notebooks, with read-only provenance note), ECG (6 result figures from the GitHub V2 branch on 71 unique test images, source dataset Khan, Hussain & Malik 2021 under CC BY 4.0, raw images not versioned), SangConnect (15 local captures, synthetic demo accounts/data, simulated SMS), Hifz (12 portrait captures, local experimental Flutter web build with bundled corpus and no passage persistence), Pass'Tranquille (14 local captures, demo dataset 2026.12-demo.1, unofficial demonstration network, verified OpenStreetMap basemap), TAM (15 local captures, synthetic demo accounts/data).
- Data Lab also renders six optional `labs` cards (task, method, result, note and outbound links) through `ProjectLabs`; eight Colab notebooks stored in `notebooks/data-lab/` clone the six source repositories read-only without modifying them.
- A `demo` block supports an optional click-to-load iframe (`embedUrl`) and an external link (`externalUrl`), with localized labels and a data note. No demo URL is configured because no public deployment is authorized.
- The iframe is created only on click with `sandbox`, `referrerpolicy` and lazy loading; this is an isolation precaution, not a claim that client code can be hidden. A demo must never include confidential data or code.
- No GitHub/Hugging Face resource is created or modified (ADR-008). A serverless function would only be considered if logic/data must genuinely stay server-side.
- The gallery/demo implementation does not yet include a locally compiled minified bundle; that remains an option if the owner authorizes a self-hosted synthetic demo later.
