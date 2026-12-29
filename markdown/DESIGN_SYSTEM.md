# DESIGN SYSTEM — Implemented editorial UI

| Field | Value |
|---|---|
| Document status | **Implemented v0.4 — based on the owner-supplied design references; galleries added** |
| Last updated | 2026-12-29 |
| Source references | `design/design-spec.html`, `design/Falilou_MFD - Portfolio UI.html` |
| Implementation | `public/assets/styles.css`, `src/components.mjs` |

> The content remains the owner-validated content from `content/site.mjs`. The design references guided the visual system and layout; they did not replace the more faithful project text.

---

## 1. Direction

A sober editorial portfolio: strong typography, thin rules, numbered sections, flat panels and generous whitespace. No shadows, no decorative gradients, no dashboard chrome.

Principles:

1. Content first; decoration is structural, not ornamental.
2. Status and confidentiality must be readable at a glance.
3. FR and EN share the same component structure.
4. Dark mode, keyboard access and print are first-class.
5. No invented metrics, screenshots or third-party logos; approved screenshots carry provenance and demo-data notes.

---

## 2. Color tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#FAFAF7` | `#0F1B2D` | Page background |
| `--alt` | `#EEEEE8` | `#16263D` | Alternating band |
| `--surface` | `#FFFFFF` | `#142338` | Form panel / surfaces |
| `--ink` | `#0F1B2D` | `#F2F3F5` | Primary text |
| `--muted` | `#4A5568` | `#B8BFCC` | Secondary text |
| `--line` | `#CFCEC6` | `#2B3A52` | Borders and rules |
| `--line-soft` | `#DAD9D2` | `#24344B` | Section dividers |
| `--accent` | `#1F4FD8` | `#8FB0FF` | Links and primary action |
| `--accent-strong` | `#173EAE` | `#B8CCFF` | Hover state |
| `--accent-soft` | `#E8EDFC` | `#1B3158` | Notices and secondary hover |
| `--focus` | `#B45309` | `#FBBF24` | Focus ring |
| `--warning-bg` | `#FFF7ED` | `#3B2412` | Confidentiality warning |
| `--footer-bg` | `#0F1B2D` | `#0A1422` | Footer |

Status is always expressed with text, never color alone.

---

## 3. Typography

- Family: `Inter, "Inter var", system-ui, ...` (system fallback; no network font request).
- Body: 16 px, line-height 1.6.
- Hero: `clamp(40px, 6vw, 64px)`, tight tracking.
- Page title: `clamp(36px, 6vw, 56px)`.
- Section title: `clamp(24px, 3vw, 32px)`.
- Small labels: 10–11 px, uppercase, `letter-spacing: 0.08–0.1em`.
- Reading measure: project and experience content capped at 760 px.
- No text in images.

---

## 4. Layout

- Max width: 75 rem (1200 px); inline padding 40 px desktop, 24 px tablet, 20 px mobile.
- Full-width alternating bands with 80 px block padding (64 px mobile).
- Section headings: index number + title + 2 px bottom rule; optional right-aligned link.
- Home uses a two-column hero, a two-column project grid, editorial experience rows, a two-column focus grid and an about teaser.
- Index pages use full-width records with a description list: context, contribution, stack, status.
- Detail pages use a two-column header (title / facts) and a two-column body (content / sticky status).
- Breakpoints: 1080, 900, 720, 520 px.
- No horizontal overflow at 320, 390, 768 or 1440 px (verified).

---

## 5. Components

| Component | Implementation |
|---|---|
| `SiteHeader` | Wordmark `Falilou_MFD`, six-item nav, theme toggle, `EN`/`FR` switch |
| `Hero` | Name, positioning, three actions, facts list with education/experience/profiles |
| `SectionHead` | Number, title, rule, optional “all / read more” link |
| `WorkRow` | Numbered project row with status meta and detail link |
| `ExperienceRow` | Period, title, tagline, domain and status |
| `ProjectRecord` | Context, contribution, stack, status, detail action |
| `ExperienceRecord` | Period, domain, contribution, stack, confidentiality note |
| `Badge` | Text status badge, bordered, uppercase |
| `TagList` | Flat bordered technology tags |
| `Timeline` | Period / title / place, used for education and CV |
| `SkillGroup` | Category title + tag list |
| `EntryHeader` | Title, tagline, badges, period/domain/year facts |
| `ProjectMedia` | Wrapper rendering optional demo + gallery between entry header and detail layout; absent when no media/demo |
| `ProjectGallery` | 16:10 or portrait matte viewport, caption with index, arrows/counter/hint, thumbnail strip, zoom button; controls/navigation appear only after JS enhancement |
| `ProjectDemo` | Optional click-to-load iframe frame with localized title/note and external-link action; no URL configured |
| `EntryBody` | Context, contribution, approach, stack, results, limits, links |
| `ConfidentialityNotice` | Warning-coloured aside; organisation, project, data and identifiers withheld |
| `ContactForm` | Name, email, subject, message; opens `mailto:` with pre-filled body |
| `CvPage` | Printable online CV, no original PDF published |
| `Footer` | Brand, statement, navigation, profiles, CV/email/top, copyright |
| `SkipLink` | Keyboard skip to `#main` |

---

## 6. Interaction

- Theme toggle stores `theme` in `localStorage`; otherwise follows `prefers-color-scheme`.
- Project filters change `aria-pressed`, hide records with `hidden` and show an empty state.
- Gallery thumbnails change `aria-pressed`, arrows/thumbnails switch one visible slide, count updates in an `aria-live` region, and clicking the image opens a native `<dialog>` lightbox with caption, prev/next, Escape close and backdrop click close; keyboard arrows navigate while gallery focus is active. Without JS, the first image and caption remain visible.
- Optional demo iframe is created only after clicking the localized load button; it receives a title, lazy loading, `sandbox` and referrer policy.
- Contact form prevents default submit and prepares a `mailto:` URL.
- CV “Print / PDF” calls `window.print()`.
- All interactive targets are at least 40–46 px; primary buttons are 46 px.
- Visible focus ring: 3 px `--focus`, offset 3 px.
- `prefers-reduced-motion` disables smooth scrolling.

---

## 7. Accessibility verification

- Lighthouse accessibility, best practices and SEO: **100 / 100 / 100** on FR home and FR CV (baseline before media additions; not rerun after galleries).
- One `h1` per page, semantic landmarks, correct `lang`, `hreflang` alternates.
- Accessible names include visible labels (brand and language switch fixes applied).
- Gallery images have localized alt text; controls/thumbs/lightbox buttons have localized accessible labels.
- Dark mode contrast checked by Lighthouse; text badges avoid colour-only status; gallery matte and lightbox adapt to dark tokens.
- No horizontal scroll at 320 px or on new gallery pages at 320/390/768/1440 px.

---

## 8. Print

- Header, footer, navigation actions, filters, gallery/demo blocks and theme controls are hidden.
- Bands lose backgrounds and padding; the CV is constrained only by paper width.
- CV sections, entries, projects and notices avoid page breaks inside blocks.
