# DESIGN SYSTEM — Implemented editorial UI

| Field | Value |
|---|---|
| Document status | **Implemented v0.6 — softened slate palette per owner UX feedback; galleries retained** |
| Last updated | 2026-12-31 |
| Source references | `design/design-spec.html`, `design/Falilou_MFD - Portfolio UI.html`, owner UX/UI feedback (2026-12-29) |
| Implementation | `public/assets/styles.css`, `src/components.mjs` |

> The content remains the owner-validated content from `content/site.mjs`. The design references guided the visual system and layout; they did not replace the more faithful project text. The 2026-12-29 UX adjustment softened the light palette, converted the footer to light slate and renamed the project section; it did not change the architecture or components.

---

## 1. Direction

A sober editorial portfolio: strong typography, thin rules, numbered sections, flat panels and generous whitespace. Light off-white and slate surfaces dominate; large dark navy slabs are avoided. No decorative gradients, no neon, no glow and no heavy shadows; only a subtle separation shadow is kept on framed screenshots and the lightbox.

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
| `--paper` | `#F8FAFC` | `#1B2430` | Page background |
| `--alt` | `#E9EEF4` | `#222E3C` | Alternating band |
| `--surface` | `#FFFFFF` | `#1F2A37` | Form panel / surfaces |
| `--ink` | `#334155` | `#E8EEF5` | Primary text (slate) |
| `--muted` | `#5B6B80` | `#A8B5C4` | Secondary text |
| `--line` | `#DCE3EA` | `#344354` | Borders and rules |
| `--line-soft` | `#E6ECF1` | `#2B3948` | Section dividers |
| `--accent` | `#2D738E` | `#7FB8CC` | Links and primary action (desaturated blue) |
| `--accent-strong` | `#235C73` | `#A6D0DF` | Hover state |
| `--accent-soft` | `#EAF3F6` | `#253B47` | Notices, active filter and secondary hover |
| `--focus` | `#B45309` | `#F0B45A` | Focus ring |
| `--warning-bg` | `#FBF5EA` | `#3A2A18` | Confidentiality warning |
| `--warning-border` | `#A16207` | `#D99A3C` | Warning rule |
| `--footer-bg` | `#E9EEF4` | `#222E3C` | Footer (light slate in light mode) |
| `--footer-ink` | `#334155` | `#E8EEF5` | Footer primary text |
| `--footer-muted` | `#5B6B80` | `#A8B5C4` | Footer secondary text |
| `--footer-line` | `#CBD7E2` | `#344354` | Footer rule |
| `--button-text` | `#FFFFFF` | `#14202B` | Text on primary action |
| `--gallery-bg` | `#E9EEF4` | `#141D27` | Gallery matte / image background |

Palette notes:

- The owner’s indicative palette (`#F8FAFC` paper, `#E9EEF4` alt, `#334155` ink, `#64748B` muted, `#3B82A0` accent, `#DCE3EA` border) was adopted as the base. The accent was darkened slightly to `#2D738E` and muted text to `#5B6B80` so normal text meets WCAG AA on both paper and alt surfaces.
- The light footer no longer uses a dark navy slab; it uses the light slate alt surface with slate text and tokenized hover colors.
- Dark mode keeps the same editorial hierarchy with deep slate neutrals instead of saturated navy.
- Status is always expressed with text, never color alone.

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
| `LinksBlock` | Accepts plain or FR/EN localized link labels (used for the COVID-19 “Démo Shiny” / “Shiny demo” link) |
| `Project filters` | Active filter uses `--accent-soft` fill, accent border and `--accent-strong` text instead of a dark filled pill |
| `Footer` | Brand, statement, navigation, profiles, CV/email/top, copyright; light slate surface with tokenized hovers |
| `SkipLink` | Keyboard skip to `#main`; uses accent-strong/button-text tokens |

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

- Palette contrast checks (WCAG 2.x relative luminance): ink/paper 9.90:1; ink/alt 8.88:1; muted/alt 4.66:1; accent/alt 4.55:1; accent/white 5.31:1; button text/accent 5.31:1; accent-strong/accent-soft 6.54:1; footer muted/footer bg 4.66:1. Dark equivalents: ink/paper 13.40:1; muted/alt 6.61:1; accent/paper 7.18:1.
- Lighthouse accessibility, best practices and SEO: **100 / 100 / 100** on FR home and FR CV (baseline before media and palette updates; not rerun after).
- One `h1` per page, semantic landmarks, correct `lang`, `hreflang` alternates.
- Accessible names include visible labels (brand and language switch fixes applied).
- Gallery images have localized alt text; controls/thumbs/lightbox buttons have localized accessible labels.
- Dark mode contrast checked by Lighthouse; text badges avoid colour-only status; gallery matte and lightbox adapt to dark tokens.
- No horizontal scroll on 36 FR/EN pages at 320/390/768/1440 px (144 combinations) verified after the palette update, Data Lab enrichment, ECG V2 addition, Chatbot-Gouvernement addition and Woyofal Xam Xam gallery; all 18 gallery pages tested with the lightbox and controls.

---

## 8. Print

- Header, footer, navigation actions, filters, gallery/demo blocks and theme controls are hidden.
- Bands lose backgrounds and padding; the CV is constrained only by paper width.
- CV sections, entries, projects and notices avoid page breaks inside blocks.
