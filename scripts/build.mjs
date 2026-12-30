import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { site } from "../content/site.mjs";
import { routes, routeFor } from "../src/routes.mjs";
import {
  Layout,
  HomePage,
  ProjectsPage,
  ExperiencePage,
  AboutPage,
  ContactPage,
  CvPage,
  EntryPage,
  ResearchPage,
  RootRedirect,
} from "../src/components.mjs";

if (process.argv.includes("--preview")) process.env.PREVIEW = "1";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, "..");
const dist = path.join(root, "dist");
const langs = ["fr", "en"];
const other = (lang) => (lang === "fr" ? "en" : "fr");

function html(element) {
  return `<!doctype html>\n${renderToStaticMarkup(element)}\n`;
}

async function emit(file, markup) {
  const target = path.join(dist, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, markup, "utf8");
}

async function main() {
  await rm(dist, { recursive: true, force: true });
  await mkdir(dist, { recursive: true });
  await cp(path.join(root, "public"), dist, { recursive: true });

  const countPerLang = 7;

  for (const lang of langs) {
    const ui = site.ui[lang];
    const pages = [
      {
        file: routes.home(lang),
        active: "home",
        title: `${site.name} — ${ui.allFocus}`,
        description: site.positioning[lang],
        component: HomePage,
      },
      {
        file: routes.projects(lang),
        active: "projects",
        title: `${ui.projects} — ${site.name}`,
        description: ui.projectsIntro,
        component: ProjectsPage,
      },
      {
        file: routes.experience(lang),
        active: "experience",
        title: `${ui.experience} — ${site.name}`,
        description: ui.experienceIntro,
        component: ExperiencePage,
      },
      {
        file: routes.research(lang),
        active: "research",
        title: `${ui.research} — ${site.name}`,
        description: ui.researchIntro,
        component: ResearchPage,
      },
      {
        file: routes.about(lang),
        active: "about",
        title: `${ui.about} — ${site.name}`,
        description: ui.aboutIntro,
        component: AboutPage,
      },
      {
        file: routes.contact(lang),
        active: "contact",
        title: `${ui.contact} — ${site.name}`,
        description: ui.contactIntro,
        component: ContactPage,
      },
      {
        file: routes.cv(lang),
        active: "cv",
        title: `${ui.cv} — ${site.name}`,
        description: ui.cvIntro,
        component: CvPage,
      },
    ];

    for (const item of pages) {
      await emit(
        item.file,
        html(
          h(
            Layout,
            {
              current: item.file,
              lang,
              active: item.active,
              altFile: item.file.replace(`${lang}/`, `${other(lang)}/`),
              title: item.title,
              description: item.description,
            },
            h(item.component, { current: item.file, lang }),
          ),
        ),
      );
    }

    for (const entry of site.entries) {
      if (entry.type === "research") continue;
      const file = routeFor(lang, entry);
      await emit(
        file,
        html(
          h(
            Layout,
            {
              current: file,
              lang,
              active: entry.type === "experience" ? "experience" : "projects",
              altFile: routeFor(other(lang), entry),
              title: `${entry[lang].title} — ${site.name}`,
              description: entry[lang].summary,
            },
            h(EntryPage, { current: file, lang, entry }),
          ),
        ),
      );
    }
  }

  await emit("index.html", html(h(RootRedirect)));

  console.log(
    `Built ${countPerLang * langs.length + site.entries.filter((entry) => entry.type !== "research").length * langs.length + 1} pages in dist/`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
