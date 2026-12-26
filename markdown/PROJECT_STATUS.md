# PROJECT STATUS — Portfolio implementation

| Field | Value |
|---|---|
| Document status | **Implemented v0.3 — owner review and deployment pending** |
| Last updated | 2026-12-26 |
| Phase | Static site implemented, verified and ready for owner review |
| Frontend | **Implemented** — React SSR → 29 static HTML pages |
| Content freeze | **Not reached** — final owner sign-off pending |
| Deployment | **Staging test on Netlify** (owner-managed); Vercel selected for final hosting; production deployment and domain not yet authorized |
| Stop condition | Owner approves the site and explicitly authorizes deployment |

---

## 1. Current summary

| Metric | Value |
|---|---|
| Curated entries | 8 (5 projects, 1 research focus, 2 professional experiences) |
| Languages | FR + EN, one content record per entry |
| Generated HTML pages | 29 (14 localized routes + 1 root redirect) |
| Featured projects | 3 (SangConnect, Woyofal Xam Xam, Data Lab) |
| Professional experiences | 2 (anonymized Mar–Dec 2026; SAR Aug 2025) |
| Public CV PDFs | 2 sanitized PDFs (FR/EN), generated from the online CV pages |
| Automated tests | **Passing** — 16 unit/integration/functional + preview + load |
| Build check | **Passing** — 8 entries, 29 pages, FR/EN parity, links valid |
| Lighthouse | **100 / 100 / 100** accessibility, best practices, SEO on FR home and FR CV |
| Responsive overflow | None at 320, 390, 768 or 1440 px on 16 representative routes |
| Deployment | Netlify staging test; Vercel final target |

---

## 2. Completed work

### Content and governance

- Audited public GitHub and Hugging Face profiles; documented evidence and security findings.
- Consolidated owner answers from `MISSING_INFORMATION.md` into `content/site.mjs`.
- Preserved eight curated entries; did not add Pass'Tranquille, a separate ECG entry, Sante_Front or `projet_fin`.
- Applied ADR-003 (no fabricated metrics), ADR-004 (2026 confidentiality), ADR-008 (no repository changes) and ADR-015 (two experiences).
- Named SAR only for the confirmed one-month August 2025 BI/Oil & Gas immersion, Power BI / SAP Analytics Cloud discovery and comparative study.
- Kept the March–December 2026 experience anonymized: no organization, client, project, data, identifier, screenshot, code or architecture.
- Kept the research page as interests and future directions, with no publication or expertise claim.
- Kept the contact channel to direct email, a `mailto:` form and public profiles.

### Implementation

- React 18 SSR (`renderToStaticMarkup`) generates every route; no client router.
- `src/components.mjs` implements header, footer, home, project index, experience index, research page, about page, contact page, entry pages, CV page and root redirect.
- `public/assets/styles.css` implements the editorial design system from `design/design-spec.html`: paper/alt/ink/muted/line/accent palette, numbered sections, editorial bands, flat panels, dark footer, responsive breakpoints and print rules.
- Dark mode follows system preference or a stored choice; `aria-pressed` is kept correct.
- Project filters exclude the research entry and expose an empty state.
- Contact form composes a `mailto:` URL without a backend.
- `/fr/cv/` and `/en/cv/` provide a printable online CV and a download link to a sanitized PDF. The original PDFs remain private in `CV/`.
- `public/assets/cv/` contains only the two allowlisted sanitized PDFs, generated from the CV pages with Chromium print-to-PDF.
- `scripts/check.mjs` verifies parity, local links, headings, alternates, sensitive strings and the public PDF allowlist.
- README, architecture, design system, decision log and status documentation updated to the implemented state.

---

## 3. Entry readiness

Readiness now means “ready for final owner review”, not “technically blocked”.

| # | Entry | Type | Evidence | FR | EN | State |
|---|---|---|---|---|---|---|
| 1 | SangConnect | Collective / academic | Public repo + owner-confirmed award | Ready | Ready | Conditional: final copy on team contribution |
| 2 | Woyofal Xam Xam | Academic prototype | Public repo + owner answers | Ready | Ready | Conditional: non-affiliation disclaimer retained |
| 3 | Data Lab | Personal / academic | Hugging Face Spaces + repo | Ready | Ready | Conditional: no metrics or dataset licence claim |
| 4 | COVID-19 dashboard | Academic | Owner-stated | Ready | Ready | Conditional: individual L1 scope retained |
| 5 | Hifz | Personal | Owner-stated | Ready | Ready | Conditional: “in development, unpublished” retained |
| 6 | Data & Reporting experience | Professional, confidential | Owner-stated | Ready | Ready | Conditional: strict anonymization notice |
| 7 | SAR — Business Intelligence | Professional | Owner-stated | Ready | Ready | Conditional: one-month discovery scope only |
| 8 | Research interests | Positioning | None (no publications) | Ready | Ready | Conditional: construction/maintenance notice retained |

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
| Public repository modifications | None |
| Third-party logos | None |

---

## 5. Verification evidence

| Check | Command / method | Result |
|---|---|---|
| Build | `npm run build` | 29 pages generated |
| Content/link check | `npm run check` | OK — 8 entries, 29 pages, parity and links valid |
| Test suite | `npm run test` | 16/16 passing |
| Preview build | `npm run test:preview` | `noindex` added in preview, absent in production |
| Load test | `npm run test:load` | 7,888 requests, 0 failures, 787 rps, p95 52.75 ms |
| Accessibility | Lighthouse, FR home | 100 |
| Accessibility | Lighthouse, FR CV | 100 |
| Best practices | Lighthouse, FR home/CV | 100 |
| SEO | Lighthouse, FR home/CV | 100 |
| Responsive overflow | iframe viewport test at 320/390/768/1440 px | No failures on 64 page/width combinations |
| Filters | Browser interaction | 5 project cards; AI filter exposes only Data Lab |
| Theme | Browser interaction | Light/dark toggle, storage and `aria-pressed` verified |
| CV print | Browser interaction with `window.print` stub | Handler fired |
| CV PDFs | Chromium print-to-PDF from `/fr/cv/` and `/en/cv/` | 3 A4 pages each; download links present |
| PDF text audit | `pdftotext` + sensitive-string scan | 0 sensitive hits in both PDFs |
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
| ADR-009 | Media requires explicit approval | Implemented by omission |
| ADR-010 | French as canonical source | Implemented |
| ADR-011 | Frontend stack | ACCEPTED — React SSR static output |
| ADR-012 | Visual identity | ACCEPTED — editorial system from design references |
| ADR-013 | Unverifiable project claims | Implemented |
| ADR-014 | Expected vs measured results | Implemented |
| ADR-015 | Two professional experiences | ACCEPTED — implemented |
| ADR-016 | Withhold original CV PDFs | ACCEPTED — implemented; public artifacts governed by ADR-018 |
| ADR-017 | No client-side router | ACCEPTED — implemented |
| ADR-018 | Sanitized downloadable CV PDFs | ACCEPTED — implemented |

---

## 7. Remaining owner decisions

1. Final FR/EN copy review and content freeze.
2. Final sign-off on the anonymized 2026 experience wording and the generic tool list.
3. Final approval of the online CV pages and the two sanitized PDFs.
4. Reviewer feedback from the protected Netlify staging deployment.
5. **Vercel selected for final hosting** (ADR-020); domain and final deployment authorization still pending.
6. Interactive project demos (ADR-019): confirm the project, the interaction and the implementation option.
7. Whether to add optional projects later (Pass'Tranquille, separate ECG entry, Sante_Front, `projet_fin`).
8. Whether to keep the construction/maintenance notice on the research page.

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
