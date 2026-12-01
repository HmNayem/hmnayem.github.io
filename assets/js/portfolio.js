(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector(".theme-toggle");
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-navigation");

  const storedTheme = localStorage.getItem("portfolio-theme");
  if (storedTheme === "light" || storedTheme === "dark") {
    root.dataset.theme = storedTheme;
  }
  const updateThemeLabel = () => {
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        root.dataset.theme === "light" ? "Switch to dark theme" : "Switch to light theme"
      );
    }
  };
  updateThemeLabel();

  themeToggle?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    localStorage.setItem("portfolio-theme", root.dataset.theme);
    updateThemeLabel();
  });

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navigation?.classList.toggle("is-open", !isOpen);
  });

  navigation?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelectorAll("[data-filter]").forEach((toolbar) => {
    const search = toolbar.querySelector("[data-filter-search]");
    const buttons = toolbar.querySelectorAll("[data-filter-value]");
    const target = document.querySelector(toolbar.dataset.filter);
    const rows = target
      ? Array.from(target.querySelectorAll(toolbar.dataset.filterRows || "li"))
      : [];
    let activeFilter = "all";

    const applyFilter = () => {
      const query = search?.value.trim().toLocaleLowerCase() || "";
      let visible = 0;
      rows.forEach((row) => {
        const rowText = row.textContent.toLocaleLowerCase();
        const matchesText = !query || rowText.includes(query);
        const rowYear = row.dataset.year || rowText.match(/\b20\d{2}\b/)?.[0];
        const matchesFilter = activeFilter === "all" || rowYear === activeFilter;
        row.hidden = !(matchesText && matchesFilter);
        if (!row.hidden) visible += 1;
      });
      const count = toolbar.querySelector("[data-filter-count]");
      if (count) count.textContent = `${visible} ${visible === 1 ? "result" : "results"}`;
    };

    search?.addEventListener("input", applyFilter);
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        activeFilter = button.dataset.filterValue;
        buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
        applyFilter();
      });
    });
    applyFilter();
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
})();
