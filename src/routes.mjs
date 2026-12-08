import path from "node:path";

export const routes = {
  home: (lang) => `${lang}/index.html`,
  projects: (lang) => `${lang}/projects/index.html`,
  experience: (lang) => `${lang}/experience/index.html`,
  research: (lang) => `${lang}/research/index.html`,
  about: (lang) => `${lang}/about/index.html`,
  contact: (lang) => `${lang}/contact/index.html`,
  cv: (lang) => `${lang}/cv/index.html`,
};

export function routeFor(lang, entry) {
  if (entry.type === "experience") return `${lang}/experience/${entry.slug}/index.html`;
  if (entry.type === "research") return routes.research(lang);
  return `${lang}/projects/${entry.slug}/index.html`;
}

export function href(current, target) {
  let relative = path.posix.relative(path.posix.dirname(current), target);
  if (!relative) relative = "index.html";
  if (!relative.startsWith(".")) relative = `./${relative}`;
  return relative;
}

export function asset(current, name) {
  return href(current, `assets/${name}`);
}
