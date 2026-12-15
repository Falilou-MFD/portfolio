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

if (site.entries.length !== 8) errors.push(`Expected 8 entries, found ${site.entries.length}`);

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
  for (const link of entry.links || []) {
    if (!/^https:\/\//.test(link.url)) errors.push(`${entry.slug}: non-HTTPS link ${link.url}`);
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
}

if (errors.length) {
  console.error(`Check failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`OK — ${site.entries.length} entries, ${files.length} HTML pages, FR/EN parity, links and leak checks valid.`);
}
