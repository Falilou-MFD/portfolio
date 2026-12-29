import test from "node:test";
import assert from "node:assert/strict";
import { site } from "../content/site.mjs";
import { href, routeFor, routes } from "../src/routes.mjs";

test("routes build localized paths", () => {
  assert.equal(routes.home("fr"), "fr/index.html");
  assert.equal(routes.cv("en"), "en/cv/index.html");
  assert.equal(routes.contact("fr"), "fr/contact/index.html");
});

test("routeFor maps entry types", () => {
  const project = site.entries.find((e) => e.type === "project");
  const experience = site.entries.find((e) => e.type === "experience");
  const research = site.entries.find((e) => e.type === "research");
  assert.equal(routeFor("fr", project), `fr/projects/${project.slug}/index.html`);
  assert.equal(routeFor("en", experience), `en/experience/${experience.slug}/index.html`);
  assert.equal(routeFor("fr", research), "fr/research/index.html");
});

test("href produces relative links", () => {
  assert.equal(href("fr/index.html", "fr/projects/index.html"), "./projects/index.html");
  assert.equal(href("fr/projects/index.html", "fr/index.html"), "../index.html");
  assert.equal(href("fr/projects/index.html", "en/projects/index.html"), "../../en/projects/index.html");
  assert.equal(href("fr/index.html", "fr/index.html"), "./index.html");
});

test("content source has required structure", () => {
  assert.equal(site.entries.length, 10);
  assert.equal(site.cvPdf.fr, "assets/cv/CV_Mouhamadou_Falilou_DIAGNE_FR.pdf");
  assert.equal(site.cvPdf.en, "assets/cv/CV_Mouhamadou_Falilou_DIAGNE_EN.pdf");
  assert.equal(site.location.fr, "Dakar, Sénégal");
  assert.equal(site.location.en, "Dakar, Senegal");
  for (const entry of site.entries) {
    for (const lang of ["fr", "en"]) {
      assert.ok(entry[lang]?.title?.trim(), `${entry.slug} missing ${lang} title`);
      assert.ok(entry[lang]?.summary?.trim(), `${entry.slug} missing ${lang} summary`);
    }
    if (entry.period) {
      assert.ok(entry.period.fr?.trim(), `${entry.slug} missing fr period`);
      assert.ok(entry.period.en?.trim(), `${entry.slug} missing en period`);
    }
  }
});

test("projects expose localized screenshot media", () => {
  const withMedia = site.entries.filter((entry) => entry.media);
  assert.deepEqual(
    withMedia.map((entry) => entry.slug).sort(),
    ["covid-19-dashboard", "hifz", "pass-tranquille", "sangconnect", "tam"],
  );
  const expectedCounts = {
    "covid-19-dashboard": 14,
    hifz: 12,
    "pass-tranquille": 14,
    sangconnect: 15,
    tam: 15,
  };
  for (const entry of withMedia) {
    assert.ok(["landscape", "portrait"].includes(entry.media.layout), entry.slug);
    assert.ok(entry.media.note.fr.trim(), `${entry.slug} missing fr media note`);
    assert.ok(entry.media.note.en.trim(), `${entry.slug} missing en media note`);
    assert.equal(entry.media.items.length, expectedCounts[entry.slug], `${entry.slug} screenshot count changed`);
    const seen = new Set();
    for (const item of entry.media.items) {
      assert.match(item.src, /^projects\/[a-z0-9-]+\/[a-z0-9._-]+\.png$/);
      assert.equal(seen.has(item.src), false, `${entry.slug} duplicate screenshot ${item.src}`);
      seen.add(item.src);
      for (const lang of ["fr", "en"]) {
        assert.ok(item.alt[lang].trim(), `${entry.slug} ${lang} alt missing`);
        assert.ok(item.caption[lang].trim(), `${entry.slug} ${lang} caption missing`);
      }
    }
  }
});

test("confidential experience stays anonymized in source", () => {
  const confidential = site.entries.find((e) => e.confidential);
  assert.ok(confidential, "confidential entry exists");
  const text = JSON.stringify(confidential).toLowerCase();
  for (const forbidden of ["modelsis", "dgid", "+221", "78 122"]) {
    assert.equal(text.includes(forbidden), false, `forbidden term in source: ${forbidden}`);
  }
  assert.equal(confidential.slug, "professional-experience");
});

test("UI dictionaries expose required CV labels", () => {
  for (const lang of ["fr", "en"]) {
    const ui = site.ui[lang];
    assert.ok(ui.downloadCv);
    assert.ok(ui.printCv);
    assert.ok(ui.contactCta);
    assert.equal("cvNote" in ui, true);
  }
});

test("project section naming and public COVID links are aligned", () => {
  assert.equal(site.ui.fr.selectedWork, "Projets & réalisations");
  assert.equal(site.ui.fr.selectedProjects, "Projets & réalisations");
  assert.equal(site.ui.en.selectedWork, "Projects & Work");
  assert.equal(site.ui.en.selectedProjects, "Projects & Work");
  const covid = site.entries.find((entry) => entry.slug === "covid-19-dashboard");
  assert.ok(covid, "COVID dashboard entry exists");
  assert.deepEqual(
    covid.links.map((link) => link.url),
    [
      "https://github.com/Falilou-MFD/Covid_dashboard",
      "https://faliloumfd.shinyapps.io/covid-dashboard/",
    ],
  );
  assert.deepEqual(covid.links[1].label, { fr: "Démo Shiny", en: "Shiny demo" });
  assert.equal(covid.media.layout, "landscape");
  assert.match(covid.media.note.fr, /shinyapps\.io/);
  assert.match(covid.media.note.en, /shinyapps\.io/);
});
