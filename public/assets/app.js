(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector("[data-theme-toggle]");

  const preferredTheme = () => {
    if (root.dataset.theme) return root.dataset.theme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    if (themeButton) {
      themeButton.setAttribute("aria-pressed", String(theme === "dark"));
    }
  };

  try {
    const stored = window.localStorage.getItem("theme");
    if (stored === "dark" || stored === "light") {
      applyTheme(stored);
    } else if (themeButton) {
      themeButton.setAttribute(
        "aria-pressed",
        String(window.matchMedia("(prefers-color-scheme: dark)").matches),
      );
    }
  } catch {
    // localStorage can be unavailable in private or file contexts.
  }

  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const next = preferredTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        window.localStorage.setItem("theme", next);
      } catch {
        // Ignore storage failures.
      }
    });
  }

  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const projectCards = [...document.querySelectorAll("[data-filters]")];
  const emptyMessage = document.querySelector("[data-filter-empty]");

  if (filterButtons.length && projectCards.length) {
    const applyFilter = (key) => {
      let visible = 0;
      for (const card of projectCards) {
        const match = key === "all" || card.dataset.filters.split(" ").includes(key);
        card.hidden = !match;
        if (match) visible += 1;
      }
      if (emptyMessage) emptyMessage.hidden = visible > 0;
      for (const button of filterButtons) {
        button.setAttribute("aria-pressed", String(button.dataset.filter === key));
      }
    };

    for (const button of filterButtons) {
      button.addEventListener("click", () => applyFilter(button.dataset.filter));
    }
  }

  const printButton = document.querySelector("[data-print]");
  if (printButton) {
    printButton.addEventListener("click", () => window.print());
  }

  const contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(contactForm);
      const email = contactForm.dataset.email || "";
      const subject = String(data.get("subject") || "Portfolio contact");
      const body = [
        `Nom / Name : ${data.get("name") || ""}`,
        `E-mail : ${data.get("email") || ""}`,
        "",
        String(data.get("message") || ""),
      ].join("\n");
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }
})();
