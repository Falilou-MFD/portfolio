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

  const pad = (value) => String(value).padStart(2, "0");

  for (const gallery of document.querySelectorAll("[data-gallery]")) {
    const slides = [...gallery.querySelectorAll("[data-gallery-slide]")];
    const thumbs = [...gallery.querySelectorAll("[data-gallery-thumb]")];
    const zoomButtons = [...gallery.querySelectorAll("[data-gallery-zoom]")];
    const count = gallery.querySelector("[data-gallery-count]");
    const prevButton = gallery.querySelector("[data-gallery-prev]");
    const nextButton = gallery.querySelector("[data-gallery-next]");
    const total = slides.length;
    if (!total) continue;

    const zoomLabel = gallery.dataset.galleryZoomLabel || "Enlarge screenshot";
    const closeLabel = gallery.dataset.galleryCloseLabel || "Close preview";
    const prevLabel = gallery.dataset.galleryPrevLabel || "Previous screenshot";
    const nextLabel = gallery.dataset.galleryNextLabel || "Next screenshot";

    let current = 0;
    let dialog = null;
    let dialogImage = null;
    let dialogCaption = null;

    const updateDialog = () => {
      if (!dialogImage || !dialogCaption) return;
      const slide = slides[current];
      const image = slide.querySelector("img");
      const caption = slide.querySelector(".gallery-caption span:last-child");
      if (image) {
        dialogImage.src = image.currentSrc || image.src;
        dialogImage.alt = image.alt || "";
      }
      dialogCaption.textContent = `${pad(current + 1)} / ${pad(total)} — ${
        caption ? caption.textContent : ""
      }`;
    };

    const show = (index) => {
      current = (index + total) % total;
      slides.forEach((slide, i) => {
        slide.hidden = i !== current;
      });
      thumbs.forEach((thumb, i) => {
        thumb.setAttribute("aria-pressed", String(i === current));
      });
      if (count) count.textContent = `${pad(current + 1)} / ${pad(total)}`;
      updateDialog();
    };

    const ensureDialog = () => {
      if (dialog) return;
      dialog = document.createElement("dialog");
      dialog.className = "lightbox";
      dialog.setAttribute("aria-label", zoomLabel);

      const inner = document.createElement("div");
      inner.className = "lightbox-inner";
      const bar = document.createElement("div");
      bar.className = "lightbox-bar";
      dialogCaption = document.createElement("p");
      dialogCaption.className = "lightbox-caption";
      const actions = document.createElement("div");
      actions.className = "lightbox-actions";

      if (total > 1) {
        const prev = document.createElement("button");
        prev.type = "button";
        prev.className = "lightbox-btn";
        prev.textContent = "←";
        prev.setAttribute("aria-label", prevLabel);
        prev.addEventListener("click", () => show(current - 1));

        const next = document.createElement("button");
        next.type = "button";
        next.className = "lightbox-btn";
        next.textContent = "→";
        next.setAttribute("aria-label", nextLabel);
        next.addEventListener("click", () => show(current + 1));
        actions.append(prev, next);
      }

      const close = document.createElement("button");
      close.type = "button";
      close.className = "lightbox-btn";
      close.textContent = "✕";
      close.setAttribute("aria-label", closeLabel);
      close.addEventListener("click", () => dialog.close());
      actions.append(close);

      dialogImage = document.createElement("img");
      dialogImage.className = "lightbox-img";
      dialogImage.decoding = "async";

      bar.append(dialogCaption, actions);
      inner.append(bar, dialogImage);
      dialog.append(inner);
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
      });
      document.body.append(dialog);
    };

    const openDialog = () => {
      ensureDialog();
      updateDialog();
      if (typeof dialog.showModal === "function") dialog.showModal();
    };

    zoomButtons.forEach((button) => button.addEventListener("click", openDialog));
    thumbs.forEach((thumb, index) => {
      thumb.addEventListener("click", () => show(Number(thumb.dataset.index ?? index)));
    });
    prevButton?.addEventListener("click", () => show(current - 1));
    nextButton?.addEventListener("click", () => show(current + 1));
    gallery.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        show(current - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        show(current + 1);
      }
    });
    gallery.dataset.galleryReady = "true";
  }

  for (const button of document.querySelectorAll("[data-demo-load]")) {
    button.addEventListener("click", () => {
      const frame = button.closest("[data-demo-frame]");
      const embedUrl = button.dataset.demoLoad;
      if (!frame || !embedUrl) return;
      const iframe = document.createElement("iframe");
      iframe.src = embedUrl;
      iframe.title = button.dataset.demoTitle || button.dataset.demoFrameLabel || "Demo";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.setAttribute(
        "sandbox",
        "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads allow-modals",
      );
      iframe.setAttribute("allow", "fullscreen");
      frame.replaceChildren(iframe);
    });
  }
})();
