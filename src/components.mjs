import { createElement as h, Fragment } from "react";
import { site } from "../content/site.mjs";
import { routes, routeFor, href, asset } from "./routes.mjs";

const previewMeta = () =>
  process.env.PREVIEW === "1"
    ? h("meta", { name: "robots", content: "noindex, nofollow" })
    : null;

function asText(value) {
  if (!value) return "";
  return Array.isArray(value) ? value.join(" ") : value;
}

function asItems(value) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function Badge({ children }) {
  return h("span", { className: "badge" }, children);
}

function Badges({ entry, ui }) {
  return h(
    "div",
    { className: "card-badges" },
    ...(entry.status || []).map((key) =>
      h(Badge, { key }, ui.statusLabels[key] || key),
    ),
  );
}

function statusText(entry, ui) {
  return (entry.status || []).map((key) => ui.statusLabels[key] || key).join(" · ");
}

function Tags({ items, className = "tag-list" }) {
  if (!items?.length) return null;
  return h(
    "ul",
    { className },
    ...items.map((item, index) => h("li", { key: `${item}-${index}` }, item)),
  );
}

function ListBlock({ items, heading }) {
  if (!items || (Array.isArray(items) && items.length === 0)) return null;
  const content = Array.isArray(items)
    ? h(
        "ul",
        { className: "bullet-list" },
        ...items.map((item, index) => h("li", { key: index }, item)),
      )
    : h("p", null, items);
  return h("section", { className: "block" }, h("h2", null, heading), content);
}

function LinksBlock({ links, lang, ui }) {
  if (!links?.length) return null;
  return h(
    "section",
    { className: "block" },
    h("h2", null, ui.links),
    h(
      "ul",
      { className: "link-list" },
      ...links.map((link) => {
        const label = typeof link.label === "string" ? link.label : link.label?.[lang];
        return h(
          "li",
          { key: link.url },
          h(
            "a",
            { href: link.url, target: "_blank", rel: "noopener noreferrer" },
            label,
            " ↗",
            h("span", { className: "sr-only" }, ` ${ui.external}`),
          ),
        );
      }),
    ),
  );
}

function Profiles({ className = "link-list" }) {
  return h(
    "ul",
    { className },
    h(
      "li",
      null,
      h(
        "a",
        { href: site.profiles.github, target: "_blank", rel: "noopener noreferrer" },
        "GitHub ↗",
      ),
    ),
    h(
      "li",
      null,
      h(
        "a",
        { href: site.profiles.huggingface, target: "_blank", rel: "noopener noreferrer" },
        "Hugging Face ↗",
      ),
    ),
    h(
      "li",
      null,
      h(
        "a",
        { href: site.profiles.linkedin, target: "_blank", rel: "noopener noreferrer" },
        "LinkedIn ↗",
      ),
    ),
  );
}

function CvLink({ current, lang, ui, secondary = false }) {
  return h(
    "a",
    {
      className: secondary ? "button button-secondary" : "button",
      href: href(current, routes.cv(lang)),
    },
    ui.downloadCv,
  );
}

function SectionHead({ index, title, link, linkLabel }) {
  return h(
    "div",
    { className: "section-head" },
    h(
      "div",
      { className: "section-heading" },
      h("p", { className: "section-index" }, index),
      h("h2", null, title),
    ),
    link
      ? h("a", { className: "section-link", href: link }, `${linkLabel} →`)
      : null,
  );
}

function PageHeading({ kicker, title, intro, children }) {
  return h(
    "section",
    { className: "band page-heading" },
    h(
      "div",
      { className: "wrap page-heading-inner" },
      h(
        "div",
        { className: "page-heading-copy" },
        h("p", { className: "kicker" }, kicker),
        h("h1", null, title),
        h("p", { className: "page-intro" }, intro),
      ),
      children ? h("div", { className: "page-heading-actions" }, children) : null,
    ),
  );
}

export function Layout({
  current,
  lang,
  title,
  description,
  active = "",
  altFile,
  children,
}) {
  const ui = site.ui[lang];
  const nav = [
    { key: "home", label: ui.home, file: routes.home(lang) },
    { key: "about", label: ui.about, file: routes.about(lang) },
    { key: "projects", label: ui.projects, file: routes.projects(lang) },
    { key: "experience", label: ui.experience, file: routes.experience(lang) },
    { key: "research", label: ui.research, file: routes.research(lang) },
    { key: "contact", label: ui.contact, file: routes.contact(lang) },
  ];

  const sameLangHref = lang === "fr" ? href(current, current) : href(current, altFile);
  const alternateHref = lang === "en" ? href(current, current) : href(current, altFile);

  return h(
    "html",
    { lang },
    h(
      "head",
      null,
      h("meta", { charSet: "utf-8" }),
      h("meta", { name: "viewport", content: "width=device-width, initial-scale=1" }),
      h("title", null, title),
      h("meta", { name: "description", content: description }),
      h("meta", { name: "theme-color", content: "#F8FAFC" }),
      previewMeta(),
      h("link", { rel: "alternate", hrefLang: "fr", href: sameLangHref }),
      h("link", { rel: "alternate", hrefLang: "en", href: alternateHref }),
      h("link", {
        rel: "alternate",
        hrefLang: "x-default",
        href: href(current, "index.html"),
      }),
      h("link", {
        rel: "icon",
        href: asset(current, "favicon.svg"),
        type: "image/svg+xml",
      }),
      h("link", { rel: "stylesheet", href: asset(current, "styles.css") }),
      h("script", { src: asset(current, "app.js"), defer: true }),
    ),
    h(
      "body",
      null,
      h("a", { className: "skip-link", href: "#main" }, ui.skip),
      h(
        "header",
        { className: "site-header" },
        h(
          "div",
          { className: "wrap header-inner" },
          h(
            "a",
            {
              className: "brand",
              href: href(current, routes.home(lang)),
              "aria-label": `${site.brand} — ${ui.brandLabel}`,
            },
            site.brand,
          ),
          h(
            "nav",
            { "aria-label": ui.navLabel },
            h(
              "ul",
              { className: "nav-list" },
              ...nav.map((item) =>
                h(
                  "li",
                  { key: item.key },
                  h(
                    "a",
                    {
                      href: href(current, item.file),
                      ...(active === item.key ? { "aria-current": "page" } : {}),
                    },
                    item.label,
                  ),
                ),
              ),
            ),
          ),
          h(
            "div",
            { className: "header-actions" },
            h(
              "button",
              {
                type: "button",
                className: "theme-toggle",
                "data-theme-toggle": "",
                "aria-label": ui.theme,
                "aria-pressed": "false",
                title: ui.theme,
              },
              h("span", { "aria-hidden": "true" }, "◐"),
            ),
            h(
              "a",
              {
                className: "lang-switch",
                href: href(current, altFile),
                hrefLang: lang === "fr" ? "en" : "fr",
                lang: lang === "fr" ? "en" : "fr",
                "aria-label": `${ui.switchLang} — ${ui.switchLangLabel}`,
              },
              ui.switchLang,
            ),
          ),
        ),
      ),
      h("main", { id: "main" }, children),
      h(
        "footer",
        { className: "site-footer", "aria-label": ui.footerLabel },
        h(
          "div",
          { className: "wrap footer-grid" },
          h(
            "div",
            { className: "footer-brand" },
            h(
              "a",
              { className: "footer-logo", href: href(current, routes.home(lang)) },
              site.brand,
            ),
            h("p", { className: "footer-name" }, site.name),
            h("p", { className: "footer-statement" }, site.positioning[lang]),
            h("p", { className: "footer-meta" }, site.location[lang]),
          ),
          h(
            "div",
            { className: "footer-col" },
            h("h2", null, ui.footerNav),
            h(
              "ul",
              null,
              ...nav.map((item) =>
                h(
                  "li",
                  { key: item.key },
                  h("a", { href: href(current, item.file) }, item.label),
                ),
              ),
            ),
          ),
          h(
            "div",
            { className: "footer-col" },
            h("h2", null, ui.footerOnline),
            h(Profiles),
          ),
          h(
            "div",
            { className: "footer-col" },
            h("h2", null, ui.footerInfo),
            h(
              "ul",
              null,
              h("li", null, h("a", { href: href(current, routes.cv(lang)) }, ui.cv)),
              h("li", null, h("a", { href: `mailto:${site.email}` }, site.email)),
              h("li", null, h("a", { href: "#main" }, `${ui.backToTop} ↑`)),
            ),
          ),
        ),
        h(
          "div",
          { className: "wrap footer-bottom" },
          h("p", null, `© 2026 ${site.name}. ${ui.rights}`),
        ),
      ),
    ),
  );
}

function WorkRow({ current, lang, entry, index }) {
  const data = entry[lang];
  const meta = [entry.year, statusText(entry, site.ui[lang])].filter(Boolean).join(" · ");
  return h(
    "article",
    { className: "work-row" },
    h("p", { className: "work-number" }, String(index + 1).padStart(2, "0")),
    h(
      "div",
      { className: "work-body" },
      h(
        "div",
        { className: "work-head" },
        h("h3", null, h("a", { href: href(current, routeFor(lang, entry)) }, data.title)),
        h("p", { className: "work-meta" }, meta),
      ),
      h("p", { className: "work-tagline" }, data.tagline),
      h(
        "p",
        { className: "work-status" },
        h("a", { href: href(current, routeFor(lang, entry)) }, `${site.ui[lang].viewDetails} →`),
      ),
    ),
  );
}

function ExperienceRow({ current, lang, entry, index }) {
  const data = entry[lang];
  return h(
    "article",
    { className: "experience-row" },
    h("p", { className: "work-number" }, String(index + 1).padStart(2, "0")),
    h(
      "div",
      { className: "experience-main" },
      h("p", { className: "work-meta" }, entry.period[lang]),
      h("h3", null, h("a", { href: href(current, routeFor(lang, entry)) }, data.title)),
      h("p", { className: "work-tagline" }, data.tagline),
    ),
    h(
      "div",
      { className: "experience-side" },
      h("p", { className: "work-meta" }, entry.domain),
      h(Badges, { entry, ui: site.ui[lang] }),
    ),
  );
}

export function HomePage({ current, lang }) {
  const ui = site.ui[lang];
  const featured = site.entries.filter(
    (entry) => entry.featured && entry.type === "project",
  );
  const experiences = site.entries
    .filter((entry) => entry.type === "experience")
    .sort((a, b) => a.order - b.order);

  return h(
    Fragment,
    null,
    h(
      "section",
      { className: "band hero-band" },
      h(
        "div",
        { className: "wrap hero-grid" },
        h(
          "div",
          { className: "hero-copy" },
          h("p", { className: "kicker" }, ui.heroKicker),
          h("h1", null, site.name),
          h("p", { className: "hero-lead" }, site.positioning[lang]),
          h(
            "div",
            { className: "actions" },
            h(
              "a",
              { className: "button", href: href(current, routes.projects(lang)) },
              ui.seeAllProjects,
            ),
            h(CvLink, { current, lang, ui, secondary: true }),
            h(
              "a",
              {
                className: "button button-secondary",
                href: href(current, routes.contact(lang)),
              },
              ui.contactCta,
            ),
          ),
        ),
        h(
          "aside",
          { className: "hero-panel" },
          h(
            "dl",
            { className: "facts" },
            ...site.heroFacts[lang].map((fact) =>
              h(
                "div",
                { className: "fact", key: fact.label },
                h("dt", null, fact.label),
                h("dd", null, fact.value),
              ),
            ),
            h(
              "div",
              { className: "fact" },
              h("dt", null, ui.online),
              h("dd", null, h(Profiles, { className: "link-list link-list-compact" })),
            ),
          ),
        ),
      ),
    ),
    h(
      "section",
      { className: "band" },
      h(
        "div",
        { className: "wrap" },
        h(SectionHead, {
          index: "01",
          title: ui.selectedWork,
          link: href(current, routes.projects(lang)),
          linkLabel: ui.allProjects,
        }),
        h(
          "div",
          { className: "work-grid" },
          ...featured.map((entry, index) =>
            h(WorkRow, { key: entry.slug, current, lang, entry, index }),
          ),
        ),
      ),
    ),
    h(
      "section",
      { className: "band band-alt" },
      h(
        "div",
        { className: "wrap" },
        h(SectionHead, {
          index: "02",
          title: ui.experienceTeaser,
          link: href(current, routes.experience(lang)),
          linkLabel: ui.allExperience,
        }),
        h(
          "div",
          { className: "experience-list" },
          ...experiences.map((entry, index) =>
            h(ExperienceRow, { key: entry.slug, current, lang, entry, index }),
          ),
        ),
      ),
    ),
    h(
      "section",
      { className: "band" },
      h(
        "div",
        { className: "wrap" },
        h(SectionHead, {
          index: "03",
          title: ui.focusAreas,
          link: href(current, routes.about(lang)),
          linkLabel: ui.readMore,
        }),
        h(
          "div",
          { className: "focus-list" },
          ...site.focus[lang].map((item, index) =>
            h(
              "article",
              { className: "focus-item", key: item.title },
              h("p", { className: "work-number" }, String(index + 1).padStart(2, "0")),
              h(
                "div",
                { className: "focus-body" },
                h("h3", null, item.title),
                h("p", null, item.text),
              ),
            ),
          ),
        ),
      ),
    ),
    h(
      "section",
      { className: "band band-alt" },
      h(
        "div",
        { className: "wrap about-teaser" },
        h(SectionHead, {
          index: "04",
          title: ui.about,
          link: href(current, routes.about(lang)),
          linkLabel: ui.readMore,
        }),
        h(
          "div",
          { className: "about-grid" },
          h("p", { className: "about-statement" }, site.positioning[lang]),
          h(
            "div",
            { className: "about-body" },
            h("p", null, ui.aboutIntro),
            h(Profiles, { className: "link-list link-list-inline" }),
          ),
        ),
      ),
    ),
  );
}

function ProjectRecord({ current, lang, entry }) {
  const ui = site.ui[lang];
  const data = entry[lang];
  return h(
    "article",
    { className: "record", "data-filters": (entry.filters || []).join(" ") },
    h(
      "div",
      { className: "record-head" },
      h(
        "div",
        null,
        h("p", { className: "record-kicker" }, [entry.year, data.tagline].filter(Boolean).join(" · ")),
        h("h2", null, h("a", { href: href(current, routeFor(lang, entry)) }, data.title)),
      ),
      h(Badges, { entry, ui }),
    ),
    h("p", { className: "record-summary" }, data.summary),
    h(
      "dl",
      { className: "record-dl" },
      h(
        "div",
        null,
        h("dt", null, ui.context),
        h("dd", null, asText(data.context)),
      ),
      h(
        "div",
        null,
        h("dt", null, ui.myContribution),
        h("dd", null, asText(data.contribution)),
      ),
      h(
        "div",
        null,
        h("dt", null, ui.projectStack),
        h("dd", null, data.stack?.join(" · ") || "—"),
      ),
      h(
        "div",
        null,
        h("dt", null, ui.status),
        h("dd", null, statusText(entry, ui)),
      ),
    ),
    h(
      "div",
      { className: "record-actions" },
      h("a", { className: "text-link", href: href(current, routeFor(lang, entry)) }, `${ui.viewDetails} →`),
    ),
  );
}

export function ProjectsPage({ current, lang }) {
  const ui = site.ui[lang];
  const entries = site.entries.filter((entry) => entry.type === "project");
  return h(
    Fragment,
    null,
    h(PageHeading, {
      kicker: ui.selectedWork,
      title: ui.projects,
      intro: ui.projectsIntro,
    }),
    h(
      "section",
      { className: "band" },
      h(
        "div",
        { className: "wrap" },
        h(
          "div",
          { className: "filter-bar", role: "group", "aria-label": ui.filterLabel },
          ...site.filters.map((filter, index) =>
            h(
              "button",
              {
                key: filter.key,
                type: "button",
                className: "filter-button",
                "data-filter": filter.key,
                "aria-pressed": index === 0 ? "true" : "false",
              },
              filter[lang],
            ),
          ),
        ),
        h(
          "div",
          { className: "record-list", id: "project-grid" },
          ...entries.map((entry) =>
            h(ProjectRecord, { key: entry.slug, current, lang, entry }),
          ),
        ),
        h(
          "p",
          { className: "filter-empty", "data-filter-empty": "", hidden: true },
          lang === "fr"
            ? "Aucun projet ne correspond à ce filtre."
            : "No project matches this filter.",
        ),
      ),
    ),
  );
}

function ExperienceRecord({ current, lang, entry }) {
  const ui = site.ui[lang];
  const data = entry[lang];
  return h(
    "article",
    { className: "record" },
    h(
      "div",
      { className: "record-head" },
      h(
        "div",
        null,
        h("p", { className: "record-kicker" }, `${entry.period[lang]} · ${entry.domain}`),
        h("h2", null, h("a", { href: href(current, routeFor(lang, entry)) }, data.title)),
      ),
      h(Badges, { entry, ui }),
    ),
    h("p", { className: "record-summary" }, data.summary),
    h(
      "dl",
      { className: "record-dl" },
      h("div", null, h("dt", null, ui.context), h("dd", null, asText(data.context))),
      h(
        "div",
        null,
        h("dt", null, ui.myContribution),
        h("dd", null, asText(data.contribution)),
      ),
      h(
        "div",
        null,
        h("dt", null, ui.verifiedStack),
        h("dd", null, data.stack?.join(" · ") || "—"),
      ),
      h("div", null, h("dt", null, ui.status), h("dd", null, statusText(entry, ui))),
    ),
    entry.confidential
      ? h("p", { className: "record-note" }, ui.confidentialityNotice)
      : null,
    h(
      "div",
      { className: "record-actions" },
      h("a", { className: "text-link", href: href(current, routeFor(lang, entry)) }, `${ui.viewEntry} →`),
    ),
  );
}

export function ExperiencePage({ current, lang }) {
  const ui = site.ui[lang];
  const entries = site.entries
    .filter((entry) => entry.type === "experience")
    .sort((a, b) => a.order - b.order);
  return h(
    Fragment,
    null,
    h(PageHeading, {
      kicker: ui.experienceTeaser,
      title: ui.experience,
      intro: ui.experienceIntro,
    }),
    h(
      "section",
      { className: "band" },
      h(
        "div",
        { className: "wrap" },
        h(
          "div",
          { className: "record-list" },
          ...entries.map((entry) =>
            h(ExperienceRecord, { key: entry.slug, current, lang, entry }),
          ),
        ),
      ),
    ),
  );
}

export function AboutPage({ current, lang }) {
  const ui = site.ui[lang];
  return h(
    Fragment,
    null,
    h(PageHeading, {
      kicker: ui.profile,
      title: ui.about,
      intro: ui.aboutIntro,
    }),
    h(
      "section",
      { className: "band" },
      h(
        "div",
        { className: "wrap" },
        h(SectionHead, { index: "01", title: ui.profile }),
        h(
          "div",
          { className: "about-grid" },
          h("p", { className: "about-statement" }, site.positioning[lang]),
          h(
            "div",
            { className: "about-body" },
            h("p", null, ui.aboutIntro),
            h(
              "div",
              { className: "actions" },
              h(CvLink, { current, lang, ui }),
              h(
                "a",
                { className: "button button-secondary", href: href(current, routes.contact(lang)) },
                ui.contactCta,
              ),
            ),
            h(Profiles, { className: "link-list link-list-inline" }),
          ),
        ),
      ),
    ),
    h(
      "section",
      { className: "band band-alt" },
      h(
        "div",
        { className: "wrap" },
        h(SectionHead, { index: "02", title: ui.education }),
        h(
          "ol",
          { className: "timeline" },
          ...site.education[lang].map((item) =>
            h(
              "li",
              { className: "timeline-item", key: `${item.period}-${item.title}` },
              h("p", { className: "timeline-period" }, item.period),
              h("h3", null, item.title),
              h("p", { className: "timeline-place" }, item.place),
            ),
          ),
        ),
      ),
    ),
    h(
      "section",
      { className: "band" },
      h(
        "div",
        { className: "wrap" },
        h(SectionHead, { index: "03", title: ui.skills }),
        h(
          "div",
          { className: "skills-grid" },
          ...site.skills[lang].map((group) =>
            h(
              "section",
              { className: "skill-group", key: group.title },
              h("h3", null, group.title),
              h(Tags, { items: group.items }),
            ),
          ),
        ),
      ),
    ),
    h(
      "section",
      { className: "band band-alt" },
      h(
        "div",
        { className: "wrap about-links-grid" },
        h(
          "div",
          null,
          h(SectionHead, { index: "04", title: ui.languages }),
          h(
            "ul",
            { className: "plain-list" },
            ...site.languages[lang].map((item) => h("li", { key: item }, item)),
          ),
        ),
        h(
          "div",
          null,
          h(SectionHead, { index: "05", title: ui.profiles }),
          h(Profiles),
          h(
            "p",
            { className: "about-contact" },
            h("a", { href: `mailto:${site.email}` }, site.email),
          ),
        ),
      ),
    ),
  );
}

function Field({ id, label, name, type = "text", required = false, textarea = false, autoComplete }) {
  return h(
    "div",
    { className: "field" },
    h("label", { htmlFor: id }, label),
    textarea
      ? h("textarea", { id, name, rows: 6, required })
      : h("input", { id, name, type, required, autoComplete }),
  );
}

export function ContactPage({ current, lang }) {
  const ui = site.ui[lang];
  return h(
    Fragment,
    null,
    h(PageHeading, {
      kicker: ui.contactDetails,
      title: ui.contact,
      intro: ui.contactIntro,
    }),
    h(
      "section",
      { className: "band" },
      h(
        "div",
        { className: "wrap contact-layout" },
        h(
          "div",
          { className: "contact-info" },
          h("p", { className: "kicker" }, ui.contactDetails),
          h(
            "p",
            { className: "contact-email" },
            h("a", { href: `mailto:${site.email}` }, site.email),
          ),
          h(
            "p",
            { className: "contact-location" },
            `${site.location[lang]} · ${ui.online}`,
          ),
          h(
            "div",
            { className: "contact-links" },
            h(Profiles),
            h(
              "p",
              null,
              h("a", { className: "button", href: `mailto:${site.email}` }, ui.emailMe),
            ),
          ),
        ),
        h(
          "div",
          { className: "contact-form-panel" },
          h("h2", null, ui.contactForm),
          h(
            "form",
            {
              className: "contact-form",
              "data-contact-form": "",
              "data-email": site.email,
              action: `mailto:${site.email}`,
              method: "post",
              encType: "text/plain",
            },
            h(Field, { id: "contact-name", name: "name", label: ui.formName, required: true, autoComplete: "name" }),
            h(Field, { id: "contact-email", name: "email", label: ui.formEmail, type: "email", required: true, autoComplete: "email" }),
            h(Field, { id: "contact-subject", name: "subject", label: ui.formSubject, required: true }),
            h(Field, { id: "contact-message", name: "message", label: ui.formMessage, required: true, textarea: true }),
            h("button", { type: "submit", className: "button" }, ui.formSend),
            h("p", { className: "form-note" }, ui.formNote),
          ),
        ),
      ),
    ),
  );
}

function EntryMeta({ entry, lang, ui }) {
  const rows = [];
  if (entry.period) rows.push([ui.period, entry.period[lang]]);
  if (entry.domain) rows.push([ui.domain, entry.domain]);
  if (entry.year) rows.push([ui.year, entry.year]);
  if (!rows.length) return null;
  return h(
    "dl",
    { className: "entry-facts" },
    ...rows.map(([label, value]) =>
      h("div", { key: label }, h("dt", null, label), h("dd", null, value)),
    ),
  );
}

function ProjectDemo({ lang, entry, ui }) {
  const demo = entry.demo;
  if (!demo?.embedUrl && !demo?.externalUrl) return null;
  const title = demo.title?.[lang] || ui.demoTitle;
  return h(
    "div",
    { className: "project-demo" },
    h(
      "div",
      { className: "project-demo-head" },
      h(
        "div",
        null,
        h("p", { className: "kicker" }, ui.projectPreview),
        h("h2", null, title),
        demo.note?.[lang] ? h("p", { className: "project-demo-note" }, demo.note[lang]) : null,
      ),
      demo.externalUrl
        ? h(
            "a",
            { className: "text-link", href: demo.externalUrl, target: "_blank", rel: "noopener noreferrer" },
            `${ui.demoOpen} ↗`,
          )
        : null,
    ),
    demo.embedUrl
      ? h(
          "div",
          { className: "project-demo-frame", "data-demo-frame": "" },
          h(
            "button",
            {
              type: "button",
              className: "button demo-load",
              "data-demo-load": demo.embedUrl,
              "data-demo-title": title,
              "data-demo-frame-label": ui.demoFrameTitle,
            },
            ui.demoLoad,
          ),
        )
      : null,
    demo.dataNote?.[lang]
      ? h("p", { className: "project-demo-data-note" }, demo.dataNote[lang])
      : null,
  );
}

function ProjectGallery({ current, lang, entry, ui }) {
  const items = entry.media.items;
  const layout = entry.media.layout === "portrait" ? "portrait" : "landscape";
  return h(
    "div",
    {
      className: "gallery",
      "data-gallery": "",
      "data-layout": layout,
      "data-gallery-zoom-label": ui.galleryZoom,
      "data-gallery-close-label": ui.galleryClose,
      "data-gallery-prev-label": ui.galleryPrev,
      "data-gallery-next-label": ui.galleryNext,
    },
    h(
      "div",
      { className: "gallery-head" },
      h("p", { className: "kicker" }, ui.projectPreview),
      entry.media.note?.[lang]
        ? h("p", { className: "gallery-note" }, entry.media.note[lang])
        : null,
    ),
    h(
      "div",
      { className: "gallery-viewport", "data-gallery-viewport": "" },
      ...items.map((item, index) =>
        h(
          "figure",
          {
            key: item.src,
            className: "gallery-slide",
            "data-gallery-slide": "",
            "data-index": index,
            hidden: index !== 0,
          },
          h(
            "button",
            {
              type: "button",
              className: "gallery-zoom",
              "data-gallery-zoom": "",
              "aria-label": `${ui.galleryZoom} — ${item.caption[lang]}`,
            },
            h("img", {
              src: asset(current, item.src),
              alt: item.alt[lang],
              decoding: "async",
              loading: index === 0 ? "eager" : "lazy",
            }),
          ),
          h(
            "figcaption",
            { className: "gallery-caption" },
            h(
              "span",
              { className: "gallery-caption-index" },
              `${String(index + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`,
            ),
            h("span", null, item.caption[lang]),
          ),
        ),
      ),
    ),
    items.length > 1
      ? h(
          "div",
          { className: "gallery-controls", "data-gallery-controls": "" },
          h(
            "div",
            { className: "gallery-bar" },
            h(
              "p",
              { className: "gallery-count", "data-gallery-count": "", "aria-live": "polite" },
              `01 / ${String(items.length).padStart(2, "0")}`,
            ),
            h("p", { className: "gallery-hint" }, ui.galleryZoomHint),
            h(
              "div",
              { className: "gallery-nav" },
              h(
                "button",
                {
                  type: "button",
                  className: "gallery-arrow",
                  "data-gallery-prev": "",
                  "aria-label": ui.galleryPrev,
                },
                "←",
              ),
              h(
                "button",
                {
                  type: "button",
                  className: "gallery-arrow",
                  "data-gallery-next": "",
                  "aria-label": ui.galleryNext,
                },
                "→",
              ),
            ),
          ),
          h(
            "div",
            { className: "gallery-thumbs", role: "group", "aria-label": ui.galleryLabel },
            ...items.map((item, index) =>
              h(
                "button",
                {
                  key: item.src,
                  type: "button",
                  className: "gallery-thumb",
                  "data-gallery-thumb": "",
                  "data-index": index,
                  "aria-pressed": index === 0 ? "true" : "false",
                  "aria-label": `${ui.galleryView} ${index + 1} — ${item.caption[lang]}`,
                },
                h("img", {
                  src: asset(current, item.src),
                  alt: "",
                  loading: "lazy",
                  decoding: "async",
                }),
              ),
            ),
          ),
        )
      : null,
  );
}

function ProjectMedia({ current, lang, entry }) {
  const ui = site.ui[lang];
  if (!entry.media?.items?.length && !entry.demo) return null;
  return h(
    "section",
    { className: "project-media", "aria-label": ui.projectPreview },
    entry.demo ? h(ProjectDemo, { lang, entry, ui }) : null,
    entry.media?.items?.length
      ? h(ProjectGallery, { current, lang, entry, ui })
      : null,
  );
}

function ProjectLabs({ lang, entry, ui }) {
  if (!entry.labs?.length) return null;
  return h(
    "section",
    { className: "block lab-section" },
    h("h2", null, ui.labExperiments),
    h(
      "div",
      { className: "lab-grid" },
      ...entry.labs.map((lab, index) =>
        h(
          "article",
          { className: "lab-card", key: lab.key },
          h(
            "div",
            { className: "lab-head" },
            h("p", { className: "lab-index" }, String(index + 1).padStart(2, "0")),
            h("h3", null, lab.title),
          ),
          h("p", { className: "lab-task" }, lab.task[lang]),
          h(
            "dl",
            { className: "lab-details" },
            h(
              "div",
              null,
              h("dt", null, ui.labMethod),
              h("dd", null, lab.method[lang]),
            ),
            h(
              "div",
              null,
              h("dt", null, ui.labResult),
              h("dd", null, lab.result[lang]),
            ),
          ),
          lab.note?.[lang] ? h("p", { className: "lab-note" }, lab.note[lang]) : null,
          h(
            "ul",
            { className: "lab-links" },
            ...(lab.links || []).map((link) => {
              const label = typeof link.label === "string" ? link.label : link.label?.[lang];
              return h(
                "li",
                { key: link.url },
                h(
                  "a",
                  { href: link.url, target: "_blank", rel: "noopener noreferrer" },
                  label,
                  " ↗",
                  h("span", { className: "sr-only" }, ` ${ui.external}`),
                ),
                link.note?.[lang]
                  ? h("span", { className: "lab-link-note" }, link.note[lang])
                  : null,
              );
            }),
          ),
        ),
      ),
    ),
  );
}

export function EntryPage({ current, lang, entry, embedded = false }) {
  const ui = site.ui[lang];
  const data = entry[lang];
  const back = entry.type === "experience" ? routes.experience(lang) : routes.projects(lang);
  const backLabel = entry.type === "experience" ? ui.backToExperience : ui.backToProjects;

  const stackHeading =
    entry.type === "experience"
      ? ui.verifiedStack
      : entry.type === "research"
        ? ui.technologies
        : ui.projectStack;

  const stack = data.stack?.length
    ? h(
        "section",
        { className: "block" },
        h("h2", null, stackHeading),
        h(Tags, { items: data.stack }),
      )
    : entry.confidential
      ? h(
          "section",
          { className: "block" },
          h("h2", null, ui.verifiedStack),
          h("p", null, ui.toolsWithheld),
        )
      : null;

  const confidentiality = entry.confidential
    ? h(
        "aside",
        { className: "notice notice-strict" },
        h("p", null, ui.confidentialityNotice),
      )
    : null;

  const notice = entry.notice?.[lang]
    ? h("aside", { className: "notice" }, h("p", null, entry.notice[lang]))
    : null;

  const content = h(
    Fragment,
    null,
    embedded
      ? null
      : h(
          "div",
          { className: "entry-top" },
          h("a", { className: "back-link", href: href(current, back) }, `← ${backLabel}`),
        ),
    h(
      "header",
      { className: "entry-header" },
      h(
        "div",
        { className: "entry-heading" },
        h(
          "p",
          { className: "kicker" },
          entry.type === "experience" ? ui.experience : ui.projects,
        ),
        embedded ? h("h2", null, data.title) : h("h1", null, data.title),
        h("p", { className: "entry-tagline" }, data.tagline),
      ),
      h(
        "aside",
        { className: "entry-side" },
        h(Badges, { entry, ui }),
        h(EntryMeta, { entry, lang, ui }),
      ),
    ),
    embedded ? null : h(ProjectMedia, { current, lang, entry }),
    h(
      "div",
      { className: "entry-layout" },
      h(
        "div",
        { className: "entry-main" },
        h("p", { className: "entry-summary" }, data.summary),
        confidentiality,
        h(ListBlock, { items: data.context, heading: ui.context }),
        h(ListBlock, { items: data.contribution, heading: ui.myContribution }),
        h(ListBlock, { items: data.approach, heading: ui.approach }),
        h(ProjectLabs, { lang, entry, ui }),
        stack,
        h(ListBlock, { items: data.results, heading: ui.results }),
        h(ListBlock, { items: data.limitations, heading: ui.limitations }),
        notice,
        h(LinksBlock, { links: entry.links, lang, ui }),
      ),
      h(
        "aside",
        { className: "entry-aside" },
        h("p", { className: "entry-aside-label" }, ui.status),
        h("p", { className: "entry-aside-value" }, statusText(entry, ui)),
        entry.period
          ? h(
              "p",
              { className: "entry-aside-label" },
              ui.period,
            )
          : null,
        entry.period
          ? h("p", { className: "entry-aside-value" }, entry.period[lang])
          : null,
      ),
    ),
  );

  if (embedded) return h("div", { className: "entry-content" }, content);

  return h(
    "article",
    { className: "band entry-band" },
    h("div", { className: "wrap entry-wrap" }, content),
  );
}

export function ResearchPage({ current, lang }) {
  const ui = site.ui[lang];
  const research = site.entries.find((entry) => entry.slug === "research-interests");
  const related = site.entries.filter((entry) =>
    ["covid-19-dashboard", "data-lab"].includes(entry.slug),
  );
  return h(
    Fragment,
    null,
    h(PageHeading, {
      kicker: ui.focusAreas,
      title: ui.research,
      intro: ui.researchIntro,
    }),
    h(
      "section",
      { className: "band band-alt" },
      h(
        "div",
        { className: "wrap" },
        h(EntryPage, { current, lang, entry: research, embedded: true }),
      ),
    ),
    h(
      "section",
      { className: "band" },
      h(
        "div",
        { className: "wrap" },
        h(SectionHead, { index: "02", title: ui.relatedWork }),
        h(
          "ul",
          { className: "link-list link-list-stacked" },
          ...related.map((entry) =>
            h(
              "li",
              { key: entry.slug },
              h("a", { href: href(current, routeFor(lang, entry)) }, entry[lang].title),
            ),
          ),
        ),
      ),
    ),
  );
}

function CvExperience({ entry, ui, lang }) {
  const data = entry[lang];
  return h(
    "div",
    { className: "cv-entry" },
    h(
      "div",
      { className: "cv-entry-head" },
      h("h3", null, data.title),
      h("span", null, entry.period[lang]),
    ),
    h("p", { className: "cv-entry-meta" }, entry.confidential ? ui.confidentialityNotice : entry.domain),
    h("p", null, data.summary),
    h(
      "ul",
      { className: "bullet-list" },
      ...asItems(data.contribution).map((item, index) => h("li", { key: index }, item)),
    ),
  );
}

export function CvPage({ current, lang }) {
  const ui = site.ui[lang];
  const experiences = site.entries
    .filter((entry) => entry.type === "experience")
    .sort((a, b) => a.order - b.order);
  const projects = site.entries.filter(
    (entry) => entry.featured && entry.type === "project",
  );

  return h(
    "section",
    { className: "band cv-band" },
    h(
      "div",
      { className: "wrap cv" },
      h(
        "header",
        { className: "cv-header" },
        h(
          "div",
          null,
          h("p", { className: "kicker" }, "CV"),
          h("h1", null, site.name),
          h("p", { className: "cv-title" }, ui.heroKicker),
          h("p", { className: "cv-intro" }, ui.cvIntro),
        ),
        h(
          "div",
          { className: "cv-actions" },
          h(
            "a",
            { className: "button", href: href(current, site.cvPdf[lang]), download: "" },
            ui.downloadCv,
          ),
          h("button", { type: "button", className: "button button-secondary", "data-print": "" }, ui.printCv),
          h(
            "a",
            { className: "button button-secondary", href: href(current, routes.contact(lang)) },
            ui.contactCta,
          ),
        ),
      ),
      h(
        "div",
        { className: "cv-contact" },
        h("a", { href: `mailto:${site.email}` }, site.email),
        h("span", null, site.location[lang]),
        h(
          "a",
          { href: site.profiles.linkedin, target: "_blank", rel: "noopener noreferrer" },
          "LinkedIn ↗",
        ),
        h(
          "a",
          { href: site.profiles.github, target: "_blank", rel: "noopener noreferrer" },
          "GitHub ↗",
        ),
        h(
          "a",
          { href: site.profiles.huggingface, target: "_blank", rel: "noopener noreferrer" },
          "Hugging Face ↗",
        ),
      ),
      h(
        "section",
        { className: "cv-section" },
        h("h2", null, ui.education),
        h(
          "ol",
          { className: "timeline" },
          ...site.education[lang].map((item) =>
            h(
              "li",
              { className: "timeline-item", key: `${item.period}-${item.title}` },
              h("p", { className: "timeline-period" }, item.period),
              h("h3", null, item.title),
              h("p", { className: "timeline-place" }, item.place),
            ),
          ),
        ),
      ),
      h(
        "section",
        { className: "cv-section" },
        h("h2", null, ui.experience),
        ...experiences.map((entry) =>
          h(CvExperience, { key: entry.slug, entry, ui, lang }),
        ),
      ),
      h(
        "section",
        { className: "cv-section" },
        h("h2", null, ui.selectedProjects),
        h(
          "div",
          { className: "cv-projects" },
          ...projects.map((entry) =>
            h(
              "article",
              { className: "cv-project", key: entry.slug },
              h(
                "div",
                { className: "cv-entry-head" },
                h("h3", null, entry[lang].title),
                h("span", null, entry.year),
              ),
              h("p", null, entry[lang].tagline),
              h("p", { className: "cv-project-stack" }, entry[lang].stack?.join(" · ")),
            ),
          ),
        ),
      ),
      h(
        "section",
        { className: "cv-section" },
        h("h2", null, ui.skills),
        h(
          "div",
          { className: "skills-grid cv-skills" },
          ...site.skills[lang].map((group) =>
            h(
              "section",
              { className: "skill-group", key: group.title },
              h("h3", null, group.title),
              h(Tags, { items: group.items }),
            ),
          ),
        ),
      ),
      h(
        "section",
        { className: "cv-section" },
        h("h2", null, ui.languages),
        h(
          "ul",
          { className: "plain-list" },
          ...site.languages[lang].map((item) => h("li", { key: item }, item)),
        ),
      ),
      ui.cvNote
        ? h("aside", { className: "notice notice-strict cv-note" }, h("p", null, ui.cvNote))
        : null,
      h("p", { className: "cv-print-hint" }, ui.printHint),
    ),
  );
}

export function RootRedirect() {
  return h(
    "html",
    { lang: "fr" },
    h(
      "head",
      null,
      h("meta", { charSet: "utf-8" }),
      h("meta", { name: "viewport", content: "width=device-width, initial-scale=1" }),
      h("title", null, site.name),
      previewMeta(),
      h("link", { rel: "icon", href: "./assets/favicon.svg", type: "image/svg+xml" }),
      h("meta", { httpEquiv: "refresh", content: "0; url=./fr/index.html" }),
      h("link", { rel: "alternate", hrefLang: "fr", href: "./fr/index.html" }),
      h("link", { rel: "alternate", hrefLang: "en", href: "./en/index.html" }),
    ),
    h(
      "body",
      null,
      h(
        "p",
        null,
        "Redirection / Redirect : ",
        h("a", { href: "./fr/index.html" }, "Français"),
        " · ",
        h("a", { href: "./en/index.html" }, "English"),
      ),
      h("script", {
        dangerouslySetInnerHTML: {
          __html:
            'if(navigator.language.toLowerCase().startsWith("en"))location.replace("./en/index.html");else location.replace("./fr/index.html");',
        },
      }),
    ),
  );
}
