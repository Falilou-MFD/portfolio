import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { site } from "../content/site.mjs";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, "..");
const dist = path.join(root, "dist");
const errors = [];

function topKeys(value) {
  return Object.keys(value || {}).sort().join(",");
}

function localizedKeys(record) {
  return topKeys(record.fr) === topKeys(record.en);
}

function uiKeySets(ui) {
  const keys = Object.keys(ui).sort();
  if (keys.join(",") !== "en,fr") errors.push("UI dictionaries must contain exactly fr and en");
  if (!ui.fr || !ui.en) return;
  if (topKeys(ui.fr) !== topKeys(ui.en)) errors.push("FR/EN UI dictionaries have different keys");
  if (topKeys(ui.fr.statusLabels) !== topKeys(ui.en.statusLabels)) {
    errors.push("FR/EN status label dictionaries have different keys");
  }
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.name.endsWith(".html")) files.push(full);
  }
  return files;
}

uiKeySets(site.ui);

if (site.entries.length !== 12) errors.push(`Expected 12 entries, found ${site.entries.length}`);

for (const entry of site.entries) {
  if (!localizedKeys(entry)) errors.push(`${entry.slug}: FR/EN block keys differ`);
  if (
    entry.period &&
    (typeof entry.period !== "object" ||
      !entry.period.fr?.trim() ||
      !entry.period.en?.trim())
  ) {
    errors.push(`${entry.slug}: period must provide FR and EN text`);
  }
  for (const lang of ["fr", "en"]) {
    for (const field of ["title", "tagline", "summary"]) {
      if (!entry[lang]?.[field]?.trim()) errors.push(`${entry.slug}/${lang}: missing ${field}`);
    }
  }
  for (const status of entry.status || []) {
    if (!site.ui.fr.statusLabels[status]) errors.push(`${entry.slug}: unknown status ${status}`);
  }
  const validateLink = (link, context) => {
    if (!/^https:\/\//.test(link.url)) errors.push(`${context}: non-HTTPS link ${link.url}`);
    if (typeof link.label === "string") {
      if (!link.label.trim()) errors.push(`${context}: empty link label for ${link.url}`);
    } else if (
      !link.label?.fr?.trim() ||
      !link.label?.en?.trim() ||
      topKeys(link.label) !== "en,fr"
    ) {
      errors.push(`${context}: link label must be a string or provide FR and EN text (${link.url})`);
    }
    if (link.note && (!link.note.fr?.trim() || !link.note.en?.trim() || topKeys(link.note) !== "en,fr")) {
      errors.push(`${context}: link note must provide FR and EN text (${link.url})`);
    }
  };
  for (const link of entry.links || []) {
    validateLink(link, entry.slug);
  }
  for (const [index, lab] of (entry.labs || []).entries()) {
    const context = `${entry.slug}: lab ${lab.key || index + 1}`;
    if (!/^[a-z0-9-]+$/.test(lab.key || "")) errors.push(`${context}: invalid key`);
    if (!lab.title?.trim()) errors.push(`${context}: missing title`);
    for (const field of ["task", "method", "result"]) {
      if (!lab[field]?.fr?.trim() || !lab[field]?.en?.trim() || topKeys(lab[field]) !== "en,fr") {
        errors.push(`${context}: ${field} must provide FR and EN text`);
      }
    }
    if (lab.note && (!lab.note.fr?.trim() || !lab.note.en?.trim() || topKeys(lab.note) !== "en,fr")) {
      errors.push(`${context}: note must provide FR and EN text`);
    }
    if (!Array.isArray(lab.links) || !lab.links.length) {
      errors.push(`${context}: links must be a non-empty array`);
    }
    for (const link of lab.links || []) validateLink(link, context);
  }
  if (entry.media) {
    const media = entry.media;
    if (!["landscape", "portrait"].includes(media.layout)) {
      errors.push(`${entry.slug}: media.layout must be landscape or portrait`);
    }
    if (!media.note?.fr?.trim() || !media.note?.en?.trim()) {
      errors.push(`${entry.slug}: media.note must provide FR and EN text`);
    }
    if (!Array.isArray(media.items) || !media.items.length) {
      errors.push(`${entry.slug}: media.items must be a non-empty array`);
    }
    for (const [index, item] of (media.items || []).entries()) {
      const label = `${entry.slug}: media item ${index + 1}`;
      if (!/^projects\/[a-z0-9-]+\/[a-z0-9._-]+\.(png|jpe?g|webp)$/i.test(item.src || "")) {
        errors.push(`${label}: invalid src ${item.src}`);
      }
      for (const lang of ["fr", "en"]) {
        if (!item.alt?.[lang]?.trim()) errors.push(`${label}: missing ${lang} alt`);
        if (!item.caption?.[lang]?.trim()) errors.push(`${label}: missing ${lang} caption`);
      }
      if (item.src) {
        const assetPath = path.join(dist, "assets", item.src);
        const exists = await readFile(assetPath).then(() => true).catch(() => false);
        if (!exists) errors.push(`${label}: missing asset ${item.src}`);
      }
    }
  }
  if (entry.demo) {
    const demo = entry.demo;
    if (!demo.embedUrl && !demo.externalUrl) {
      errors.push(`${entry.slug}: demo requires embedUrl or externalUrl`);
    }
    for (const key of ["embedUrl", "externalUrl"]) {
      if (demo[key] && !/^https:\/\//.test(demo[key])) {
        errors.push(`${entry.slug}: demo.${key} must use HTTPS`);
      }
    }
  }
}

const experiences = site.entries.filter((entry) => entry.type === "experience");
if (experiences.length !== 2) errors.push("Expected exactly 2 professional experiences");
const ordered = [...experiences].sort((a, b) => a.order - b.order);
if (ordered[0]?.slug !== "professional-experience" || ordered[1]?.slug !== "sar-business-intelligence") {
  errors.push("Experience order is not reverse chronological");
}

const files = await walk(dist);
if (!files.length) errors.push("dist/ is empty — run npm run build first");

const sensitiveStrings = [
  "ModelSis",
  "DGID",
  "78 122 24 46",
  "+221",
  "Système de Gestion Foncière",
  "Système de Gestion Fonciere",
  "CV_Mouhamadou_Falilou_DIAGNE_Dec2026",
];

const publicCvFiles = new Set(
  Object.entries(site.cvPdf || {}).map(([lang, file]) => {
    if (!/^assets\/cv\/[A-Za-z0-9._-]+\.pdf$/.test(file || "")) {
      errors.push(`site.cvPdf.${lang}: invalid public PDF path`);
    }
    return path.posix.basename(file || "");
  }),
);
if (!site.cvPdf?.fr || !site.cvPdf?.en) errors.push("site.cvPdf must define fr and en PDFs");

const cvDir = path.join(dist, "assets", "cv");
const cvFiles = await readdir(cvDir).catch(() => []);
for (const name of cvFiles) {
  if (!publicCvFiles.has(name)) {
    errors.push(`dist/assets/cv contains an unauthorized file: ${name}`);
  }
}
for (const name of publicCvFiles) {
  if (!cvFiles.includes(name)) {
    errors.push(`dist/assets/cv is missing the public CV PDF: ${name}`);
  } else {
    const pdf = await readFile(path.join(cvDir, name));
    if (pdf.subarray(0, 5).toString() !== "%PDF-") {
      errors.push(`dist/assets/cv/${name}: not a valid PDF file`);
    }
  }
}

for (const file of files) {
  const html = await readFile(file, "utf8");
  const relative = path.relative(dist, file).split(path.sep).join("/");
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  if (relative !== "index.html" && h1Count !== 1) {
    errors.push(`${relative}: expected one h1, found ${h1Count}`);
  }

  if (relative.includes("/")) {
    const lang = relative.split("/")[0];
    if (!/<html lang="(fr|en)"/.test(html)) errors.push(`${relative}: invalid html lang`);
    const alternates = (html.match(/rel="alternate"/g) || []).length;
    if (alternates < 3) errors.push(`${relative}: fewer than 3 hreflang alternates`);
    if (lang === "fr" && !/class="lang-switch"[^>]*hrefLang="en"[^>]*>EN<\/a>/.test(html)) {
      errors.push(`${relative}: missing EN switch`);
    }
    if (lang === "en" && !/class="lang-switch"[^>]*hrefLang="fr"[^>]*>FR<\/a>/.test(html)) {
      errors.push(`${relative}: missing FR switch`);
    }
  }

  if (/\bTODO\b/i.test(html)) errors.push(`${relative}: TODO text leaked into output`);
  if (/85\s*[-–]\s*95/.test(html)) errors.push(`${relative}: unpublished ECG metric leaked into output`);
  for (const term of sensitiveStrings) {
    if (html.includes(term)) errors.push(`${relative}: sensitive string "${term}" leaked into output`);
  }
  for (const match of html.matchAll(/<a\b[^>]*href="([^"]*\.pdf)"[^>]*>/gi)) {
    const [tag, link] = match;
    const name = path.posix.basename(link);
    if (!publicCvFiles.has(name)) {
      errors.push(`${relative}: unauthorized PDF link ${link}`);
    }
    if (!/\bdownload(?:\s|=|>)/i.test(tag)) {
      errors.push(`${relative}: PDF link is missing the download attribute: ${link}`);
    }
    if (relative !== "fr/cv/index.html" && relative !== "en/cv/index.html") {
      errors.push(`${relative}: PDF link is only allowed on the CV pages`);
    }
  }
  if (relative === "fr/cv/index.html" && !html.includes("CV_Mouhamadou_Falilou_DIAGNE_FR.pdf")) {
    errors.push("fr/cv/index.html: missing the French public CV PDF link");
  }
  if (relative === "en/cv/index.html" && !html.includes("CV_Mouhamadou_Falilou_DIAGNE_EN.pdf")) {
    errors.push("en/cv/index.html: missing the English public CV PDF link");
  }

  const hrefs = [...html.matchAll(/href="(\.[^"#?]+)"/g)].map((match) => match[1]);
  for (const href of hrefs) {
    const target = path.resolve(path.dirname(file), href);
    const exists = await readFile(target).then(() => true).catch(() => false);
    if (!exists) errors.push(`${relative}: broken local link ${href}`);
  }
  const sources = [...html.matchAll(/<img\b[^>]*\bsrc="(\.[^"#?]+)"/g)].map((match) => match[1]);
  for (const src of sources) {
    const target = path.resolve(path.dirname(file), src);
    const exists = await readFile(target).then(() => true).catch(() => false);
    if (!exists) errors.push(`${relative}: broken local image ${src}`);
  }
}

if (errors.length) {
  console.error(`Check failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`OK — ${site.entries.length} entries, ${files.length} HTML pages, FR/EN parity, links and leak checks valid.`);
}
