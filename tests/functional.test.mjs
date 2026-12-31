import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

async function html(rel) {
  return readFile(path.join(dist, rel), "utf8");
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

test("CV pages contain download links and no removed CV note", async () => {
  const fr = await html("fr/cv/index.html");
  const en = await html("en/cv/index.html");

  assert.match(fr, /href="[^"]*CV_Mouhamadou_Falilou_DIAGNE_FR\.pdf"[^>]*download/);
  assert.match(en, /href="[^"]*CV_Mouhamadou_Falilou_DIAGNE_EN\.pdf"[^>]*download/);
  assert.match(fr, /<p class="kicker">CV<\/p>/);
  assert.match(en, /<p class="kicker">CV<\/p>/);
  assert.doesNotMatch(fr, /version assainie/);
  assert.doesNotMatch(en, /sanitized version/);
  assert.doesNotMatch(fr, /class="notice notice-strict cv-note"/);
  assert.doesNotMatch(en, /class="notice notice-strict cv-note"/);
});

test("no update date is rendered anywhere but location remains", async () => {
  const pages = (await walk(dist)).filter((file) => file.endsWith(".html"));
  assert.equal(pages.length, 37);
  for (const file of pages) {
    const page = await readFile(file, "utf8");
    assert.doesNotMatch(page, /Mis à jour le/, file);
    assert.doesNotMatch(page, /Updated 20\d{2}/, file);
    assert.doesNotMatch(page, /2026-12-13/, file);
  }
  assert.match(await html("fr/index.html"), /Dakar, Sénégal/);
  assert.match(await html("en/index.html"), /Dakar, Senegal/);
});

test("confidential experience is anonymized in rendered HTML", async () => {
  for (const file of ["fr/experience/professional-experience/index.html", "en/experience/professional-experience/index.html"]) {
    const page = await html(file);
    assert.match(page, /confidential|confidentiel/i);
    for (const forbidden of ["ModelSis", "DGID", "78 122 24 46", "+221"]) {
      assert.equal(page.includes(forbidden), false, `${file} leaks ${forbidden}`);
    }
  }
});

test("home pages expose main navigation and CTAs", async () => {
  const fr = await html("fr/index.html");
  const en = await html("en/index.html");
  for (const page of [fr, en]) {
    assert.match(page, /class="nav-list"/);
    assert.match(page, /class="site-footer"/);
    assert.match(page, /id="main"/);
  }
  assert.match(fr, /Voir tous les projets/);
  assert.match(en, /View all projects/);
});

test("contact pages use mailto form and expose email", async () => {
  const fr = await html("fr/contact/index.html");
  const en = await html("en/contact/index.html");
  for (const page of [fr, en]) {
    assert.match(page, /action="mailto:falilou1999@gmail.com"/);
    assert.match(page, /name="subject"/);
    assert.match(page, /name="message"/);
    assert.match(page, /data-contact-form/);
  }
});

test("project filter UI is present and research is not a project card", async () => {
  const fr = await html("fr/projects/index.html");
  assert.match(fr, /data-filter="all"/);
  assert.match(fr, /data-filter="academic"/);
  assert.doesNotMatch(fr, /data-project-card[^>]*data-kind="research"/);
});

test("project pages render accessible screenshot galleries", async () => {
  const cases = [
    ["fr/projects/chatbot-gouvernement/index.html", "Démonstration — décisions du Conseil des ministres du 7 janvier 2026"],
    ["en/projects/chatbot-gouvernement/index.html", "Demo — decisions of the 7 January 2026 Council of Ministers"],
    ["fr/projects/data-lab/index.html", "Démo publique Hugging Face ClusterApp"],
    ["en/projects/data-lab/index.html", "Public Hugging Face ClusterApp demo"],
    ["fr/projects/woyofal-xam-xam/index.html", "Simulation 50 000 FCFA"],
    ["en/projects/woyofal-xam-xam/index.html", "50,000 CFA francs simulation"],
    ["fr/projects/covid-19-dashboard/index.html", "Tableau des données — 801 entrées"],
    ["en/projects/ecg/index.html", "Training curves"],
    ["fr/projects/sangconnect/index.html", "Accueil — recherche des banques"],
    ["en/projects/hifz/index.html", "Guided session"],
    ["fr/projects/pass-tranquille/index.html", "Accueil desktop"],
    ["en/projects/tam/index.html", "Audit log"],
  ];
  for (const [file, caption] of cases) {
    const page = await html(file);
    assert.match(page, /data-gallery=""/, file);
    assert.match(page, /class="gallery-viewport"/, file);
    assert.ok(page.includes(caption), `${file} missing caption: ${caption}`);
    assert.match(page, /data-gallery-thumb=""/, file);
    assert.match(page, /data-gallery-zoom=""/, file);
    assert.match(page, /loading="lazy"/, file);
  }
  const dataLabFr = await html("fr/projects/data-lab/index.html");
  const dataLabEn = await html("en/projects/data-lab/index.html");
  assert.equal((dataLabFr.match(/class="lab-card"/g) || []).length, 6);
  assert.equal((dataLabEn.match(/class="lab-card"/g) || []).length, 6);
  assert.equal((dataLabFr.match(/colab\.research\.google\.com/g) || []).length >= 8, true);
  assert.equal((dataLabEn.match(/colab\.research\.google\.com/g) || []).length >= 8, true);
  assert.match(dataLabFr, /Expérimentations/);
  assert.match(dataLabEn, /Experiments/);
});

test("no original CV PDF name leaks into HTML", async () => {
  const files = ["fr/index.html", "en/index.html", "fr/cv/index.html", "en/cv/index.html", "fr/about/index.html"];
  for (const file of files) {
    const page = await html(file);
    assert.equal(page.includes("CV_Mouhamadou_Falilou_DIAGNE_Dec2026"), false, file);
  }
});
