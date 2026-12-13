(() => {
  const searchInput = document.getElementById("toolSearch");
  const filterButtons = [...document.querySelectorAll(".filter-button")];
  const toolCards = [...document.querySelectorAll(".tool-card")];
  const noResults = document.getElementById("noResults");
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  const year = document.getElementById("year");

  let activeFilter = "all";

  function updateTools() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    let visibleCount = 0;

    toolCards.forEach((card) => {
      const categoryMatches =
        activeFilter === "all" || card.dataset.category === activeFilter;
      const searchText =
        `${card.dataset.search || ""} ${card.textContent || ""}`.toLowerCase();
      const searchMatches = !query || searchText.includes(query);
      const visible = categoryMatches && searchMatches;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    if (noResults) noResults.hidden = visibleCount !== 0;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter || "all";
      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      updateTools();
    });
  });

  searchInput?.addEventListener("input", updateTools);

  // Press "/" to focus search, unless the user is already typing.
  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const typing =
      target instanceof HTMLElement &&
      (target.isContentEditable ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
    if (event.key === "/" && !typing) {
      event.preventDefault();
      searchInput?.focus();
    }
    if (event.key === "Escape" && document.activeElement === searchInput) {
      searchInput.value = "";
      updateTools();
      searchInput.blur();
    }
  });

  menuToggle?.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation",
    );
  });

  primaryNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
      menuToggle?.setAttribute("aria-label", "Open navigation");
    });
  });

  if (year) year.textContent = new Date().getFullYear();
  updateTools();
})();
