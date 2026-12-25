/**
 * Allies for Freedom — Editorial Navigation, Reading Progress & Archive Filtering
 */
(function () {
  "use strict";

  // Mobile navigation toggle
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const navList = document.getElementById("primary-nav-list");
  if (menuBtn && navList) {
    menuBtn.addEventListener("click", function () {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      navList.classList.toggle("is-open", !expanded);
      menuBtn.textContent = expanded ? "Menu" : "Close";
    });
  }

  // Reading progress indicator on essay/archive pages
  const progressBar = document.getElementById("reading-progress");
  if (progressBar) {
    const updateProgress = function () {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = pct.toFixed(1) + "%";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  // Newsletter / quarterly dispatch form handler (static preview feedback)
  const signupForm = document.getElementById("dispatch-form");
  const signupFeedback = document.getElementById("dispatch-feedback");
  if (signupForm && signupFeedback) {
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const input = signupForm.querySelector('input[type="email"]');
      const email = input ? input.value.trim() : "";
      if (!email) return;
      signupFeedback.textContent =
        "Thank you — " + email + " has been noted for the quarterly Preservation & Heritage Dispatch.";
      if (input) input.value = "";
    });
  }

  // Contact Us form handler (validates inputs and provides instant confirmation)
  const contactForm = document.getElementById("contact-form");
  const contactFeedback = document.getElementById("contact-feedback");
  if (contactForm && contactFeedback) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const nameInput = document.getElementById("contact-name");
      const emailInput = document.getElementById("contact-email");
      const msgInput = document.getElementById("contact-message");
      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const msg = msgInput ? msgInput.value.trim() : "";

      if (!name || !email || !msg) {
        contactFeedback.style.color = "var(--brick)";
        contactFeedback.textContent =
          "Please fill in your name, email address, and message before sending.";
        return;
      }

      contactFeedback.style.color = "var(--pine)";
      contactFeedback.textContent =
        "Thank you, " + name + ". Your inquiry has been recorded for the Allies for Freedom editorial desk (editor@alliesforfreedom.org).";
      contactForm.reset();
    });
  }

  // Archive & Pillar live filtering
  const filterTabs = document.querySelectorAll("[data-filter-tab]");
  const searchInput = document.getElementById("archive-search");
  const filterItems = document.querySelectorAll("[data-category]");

  if (filterItems.length > 0) {
    let activeCategory = "all";

    const applyFilters = function () {
      const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
      let visibleCount = 0;
      filterItems.forEach(function (item) {
        const cats = (item.getAttribute("data-category") || "").toLowerCase();
        const text = (item.textContent || "").toLowerCase();
        const matchesCat = activeCategory === "all" || cats.indexOf(activeCategory) !== -1;
        const matchesQuery = !query || text.indexOf(query) !== -1;
        const show = matchesCat && matchesQuery;
        item.style.display = show ? "" : "none";
        if (show) visibleCount++;
      });

      const emptyEl = document.getElementById("archive-empty");
      if (emptyEl) {
        emptyEl.style.display = visibleCount === 0 ? "block" : "none";
      }
    };

    filterTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        filterTabs.forEach(function (t) {
          t.classList.remove("is-active");
          t.setAttribute("aria-pressed", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-pressed", "true");
        activeCategory = tab.getAttribute("data-filter-tab") || "all";
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilters);
    }
  }
})();
