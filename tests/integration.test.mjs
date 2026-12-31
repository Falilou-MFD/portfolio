import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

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

test("dist contains expected pages and assets", async () => {
  const files = (await walk(dist)).map((f) => path.relative(dist, f).split(path.sep).join("/"));
  assert.ok(files.includes("index.html"));
  assert.ok(files.includes("fr/index.html"));
  assert.ok(files.includes("en/index.html"));
  assert.ok(files.includes("fr/cv/index.html"));
  assert.ok(files.includes("en/cv/index.html"));
  assert.ok(files.includes("assets/cv/CV_Mouhamadou_Falilou_DIAGNE_FR.pdf"));
  assert.ok(files.includes("assets/cv/CV_Mouhamadou_Falilou_DIAGNE_EN.pdf"));
  assert.ok(files.includes("assets/styles.css"));
  assert.ok(files.includes("assets/app.js"));
  assert.ok(files.includes("assets/projects/sangconnect/banques.png"));
  assert.ok(files.includes("assets/projects/chatbot-gouvernement/conseil-7-janvier-decisions.png"));
  assert.ok(files.includes("assets/projects/covid-19-dashboard/vue-ensemble.png"));
  assert.ok(files.includes("assets/projects/data-lab/data-lab-clusterapp.png"));
  assert.ok(files.includes("assets/projects/ecg/matrice-confusion.png"));
  assert.ok(files.includes("assets/projects/hifz/evaluation.png"));
  assert.ok(files.includes("assets/projects/pass-tranquille/goree-mobile.png"));
  assert.ok(files.includes("assets/projects/tam/journal-audit.png"));
  assert.ok(files.includes("assets/projects/woyofal-xam-xam/simulation-50-000-desktop.png"));
  const html = files.filter((f) => f.endsWith(".html"));
  assert.equal(html.length, 37);
});

test("check script passes", () => {
  const out = execFileSync(process.execPath, ["scripts/check.mjs"], {
    cwd: root,
    encoding: "utf8",
  });
  assert.match(out, /OK/);
  assert.match(out, /12 entries/);
  assert.match(out, /37 HTML pages/);
});

test("localized pages expose lang and alternates", async () => {
  for (const file of ["fr/index.html", "en/index.html", "fr/projects/index.html"]) {
    const html = await readFile(path.join(dist, file), "utf8");
    const lang = file.startsWith("fr/") ? "fr" : "en";
    assert.match(html, new RegExp(`<html lang="${lang}">`));
    assert.match(html, /hrefLang="fr"/);
    assert.match(html, /hrefLang="en"/);
    assert.match(html, /hrefLang="x-default"/);
  }
});
