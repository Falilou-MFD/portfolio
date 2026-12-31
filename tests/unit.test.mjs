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
  assert.equal(site.entries.length, 12);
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
    [
      "chatbot-gouvernement",
      "covid-19-dashboard",
      "data-lab",
      "ecg",
      "hifz",
      "pass-tranquille",
      "sangconnect",
      "tam",
      "woyofal-xam-xam",
    ],
  );
  const expectedCounts = {
    "chatbot-gouvernement": 20,
    "covid-19-dashboard": 14,
    "data-lab": 10,
    ecg: 6,
    hifz: 12,
    "pass-tranquille": 14,
    sangconnect: 15,
    tam: 15,
    "woyofal-xam-xam": 14,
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

test("ECG entry is non-featured and reports verified V2 results only", () => {
  const ecg = site.entries.find((entry) => entry.slug === "ecg");
  assert.ok(ecg, "ECG entry exists");
  assert.equal(ecg.type, "project");
  assert.equal(ecg.featured, false);
  assert.deepEqual(ecg.status, ["academic", "prototype"]);
  assert.equal(ecg.links[0].url, "https://github.com/Falilou-MFD/projet_ecg/tree/V2");
  assert.equal(
    ecg.links[1].url,
    "https://colab.research.google.com/github/Falilou-MFD/projet_ecg/blob/V2/ecg_projet_complet.ipynb",
  );
  assert.equal(ecg.media.layout, "landscape");
  assert.equal(ecg.media.items.length, 6);
  assert.match(ecg.media.note.fr, /branche V2/);
  assert.match(ecg.media.note.en, /V2 branch/);
  assert.match(ecg.media.note.fr, /Khan, Hussain & Malik \(2021\), CC BY 4\.0/);
  assert.match(ecg.media.note.en, /Khan, Hussain & Malik \(2021\), CC BY 4\.0/);
  assert.match(ecg.fr.results, /57,7\s*%/);
  assert.match(ecg.en.results, /57\.7\s*%/);
  assert.match(ecg.fr.limitations.join(" "), /dispositif médical/);
  assert.match(ecg.en.limitations.join(" "), /medical device/);
  const ecgText = JSON.stringify(ecg);
  assert.doesNotMatch(ecgText, /30[.,]71/);
  assert.doesNotMatch(ecgText, /Myocardite|Arrythmie|Ancienne/);
  const dataLab = site.entries.find((entry) => entry.slug === "data-lab");
  assert.equal(dataLab.links.some((link) => link.url.includes("projet_ecg")), false);
});

test("Chatbot-Gouvernement entry is non-featured and labels simulated demo captures", () => {
  const chatbot = site.entries.find((entry) => entry.slug === "chatbot-gouvernement");
  assert.ok(chatbot, "Chatbot-Gouvernement entry exists");
  assert.equal(chatbot.type, "project");
  assert.equal(chatbot.order, 9);
  assert.equal(chatbot.featured, false);
  assert.deepEqual(chatbot.status, ["prototype"]);
  assert.equal(chatbot.year, "2026");
  assert.deepEqual(chatbot.filters, ["ai", "data", "web"]);
  assert.deepEqual(
    chatbot.links.map((link) => link.url),
    ["https://github.com/Falilou-MFD/Chatbot-Gouvernement"],
  );
  assert.equal(chatbot.media.layout, "landscape");
  assert.equal(chatbot.media.items.length, 20);
  assert.match(chatbot.media.note.fr, /backend de démonstration simulé/);
  assert.match(chatbot.media.note.en, /simulated demo backend/);
  assert.match(chatbot.media.note.fr, /scores de pertinence simulés/);
  assert.match(chatbot.media.note.en, /9 corpus PDFs/);
  assert.match(chatbot.notice.fr, /sans affiliation avec le Gouvernement du Sénégal/);
  assert.match(chatbot.notice.en, /not affiliated with the Government of Senegal/);
  assert.match(chatbot.fr.limitations.join(" "), /Aucune démo en ligne/);
  assert.match(chatbot.en.limitations.join(" "), /No online demo/);
  assert.match(chatbot.fr.summary, /9 PDF et 95 pages/);
  assert.match(chatbot.en.summary, /9 PDFs and 95 pages/);
  for (const item of chatbot.media.items) {
    assert.match(item.caption.fr, /démonstration/i, `${item.src} FR caption must say démonstration`);
    assert.match(item.caption.en, /\bdemo\b/i, `${item.src} EN caption must say demo`);
  }
});

test("Data Lab lists one card per workflow with Colab notebooks, verified limits and labelled captures", () => {
  const dataLab = site.entries.find((entry) => entry.slug === "data-lab");
  assert.ok(dataLab, "Data Lab entry exists");
  assert.equal(dataLab.featured, true);
  assert.equal(dataLab.labs.length, 8);
  assert.deepEqual(
    dataLab.labs.map((lab) => lab.key),
    [
      "facebook-live-sellers",
      "ml-diabetes",
      "clustering-wheat-seeds",
      "pca-raisin",
      "students-performance",
      "car-price-prediction",
      "car-condition-classification",
      "phone-condition-classification",
    ],
  );
  for (const lab of dataLab.labs) {
    assert.equal(
      lab.links.filter((link) => link.url.startsWith("https://github.com/Falilou-MFD/")).length,
      1,
      `${lab.key} should have one repository link`,
    );
    assert.equal(
      lab.links.filter((link) => link.url.includes("colab.research.google.com")).length,
      1,
      `${lab.key} should have one Colab notebook link`,
    );
  }
  const repoUrls = [
    "https://github.com/Falilou-MFD/facebook_live_sellers",
    "https://github.com/Falilou-MFD/ML_diabetes",
    "https://github.com/Falilou-MFD/Clustering_Wheat_seeds",
    "https://github.com/Falilou-MFD/PCA_raisin",
    "https://github.com/Falilou-MFD/Students-Performance",
    "https://github.com/Falilou-MFD/ML_car_telephone",
  ];
  for (const url of repoUrls) {
    assert.equal(
      dataLab.labs.some((lab) => lab.links.some((link) => link.url === url)),
      true,
      `missing repository link ${url}`,
    );
  }
  const colabLinks = dataLab.labs.flatMap((lab) => lab.links).filter((link) => link.url.includes("colab.research.google.com"));
  assert.equal(colabLinks.length, 8);
  for (const link of colabLinks) {
    assert.match(
      link.url,
      /^https:\/\/colab\.research\.google\.com\/github\/Falilou-MFD\/portfolio\/blob\/staging\/notebooks\/data-lab\/[a-z0-9-]+\.ipynb$/,
    );
  }
  const demoUrls = dataLab.labs.flatMap((lab) => lab.links).filter((link) => link.url.includes("huggingface.co/spaces"));
  assert.deepEqual(
    demoUrls.map((link) => link.url).sort(),
    [
      "https://huggingface.co/spaces/Falilou-MFD/ClusterApp",
      "https://huggingface.co/spaces/Falilou-MFD/Etat-voiture",
      "https://huggingface.co/spaces/Falilou-MFD/Student_Performance",
      "https://huggingface.co/spaces/Falilou-MFD/selling-price-prediction",
    ],
  );
  assert.match(dataLab.labs.find((lab) => lab.key === "facebook-live-sellers").result.fr, /0,7141/);
  assert.match(dataLab.labs.find((lab) => lab.key === "phone-condition-classification").result.en, /0\.8349/);
  assert.match(dataLab.fr.limitations.join(" "), /ne constituent pas un dispositif médical/);
  assert.match(dataLab.en.limitations.join(" "), /not a medical device/);
  assert.match(dataLab.fr.limitations.join(" "), /ont renvoyé une erreur à la soumission/);
  assert.match(dataLab.en.limitations.join(" "), /returned an error on submit/);
  assert.match(dataLab.fr.limitations.join(" "), /Aucun nouveau Space Hugging Face n'a été publié/);
  assert.match(dataLab.en.limitations.join(" "), /No new Hugging Face Space was published/);
  assert.equal(dataLab.media.layout, "landscape");
  assert.equal(dataLab.media.items.length, 10);
  assert.match(dataLab.media.note.fr, /démo publique Hugging Face ClusterApp/);
  assert.match(dataLab.media.note.en, /public Hugging Face ClusterApp demo/);
  assert.match(dataLab.media.note.fr, /sorties graphiques des notebooks sources/);
  assert.match(dataLab.media.note.en, /graphical outputs from the source notebooks/);
});

test("Woyofal Xam Xam gallery documents local demo data and obsolete tariff grid", () => {
  const woyofal = site.entries.find((entry) => entry.slug === "woyofal-xam-xam");
  assert.ok(woyofal, "Woyofal entry exists");
  assert.equal(woyofal.featured, true);
  assert.equal(woyofal.media.layout, "landscape");
  assert.equal(woyofal.media.items.length, 14);
  assert.match(woyofal.media.note.fr, /Docker Compose/);
  assert.match(woyofal.media.note.en, /Docker Compose/);
  assert.match(woyofal.media.note.fr, /comptes synthétiques/);
  assert.match(woyofal.media.note.en, /synthetic accounts/);
  assert.match(woyofal.media.note.fr, /grille tarifaire historique du dépôt, aujourd'hui obsolète/);
  assert.match(woyofal.media.note.en, /historical tariff grid, now outdated/);
  assert.match(woyofal.media.note.fr, /aucune affiliation avec la SENELEC/);
  assert.match(woyofal.media.note.en, /not affiliated with SENELEC/);
  assert.equal(woyofal.media.items[0].src, "projects/woyofal-xam-xam/connexion-desktop.png");
  assert.equal(woyofal.media.items[13].src, "projects/woyofal-xam-xam/recommandation-industriel-desktop.png");
  assert.equal(woyofal.media.items.some((item) => item.src.includes("simulation-17-032-desktop")), true);
  assert.equal(woyofal.media.items.some((item) => item.src.includes("simulation-erreur-minimum-desktop")), true);
});
