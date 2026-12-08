/* Language switching, mobile menu and section reveal (no libraries) */
(function () {
  "use strict";

  const dict = window.TRANSLATIONS;
  const html = document.documentElement;
  const listeners = [];
  const isCaseStudy = /project(\.html)?$/.test(location.pathname);
  let lang = html.lang === "ar" ? "ar" : "en";

  const t = (key) => dict[lang][key] ?? dict.en[key] ?? key;

  function apply() {
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => (el.alt = t(el.dataset.i18nAlt)));
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));

    if (!isCaseStudy) {
      document.title = t("meta.title");
      document.querySelector('meta[name="description"]').content = t("meta.description");
    }
    listeners.forEach((fn) => fn(lang));
  }

  function setLang(next) {
    lang = next === "ar" ? "ar" : "en";
    try { localStorage.setItem("lang", lang); } catch (e) { /* storage blocked */ }
    // keep a shared ?lang= link from overriding the new choice on reload
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
    }
    apply();
  }

  window.I18n = {
    t,
    get lang() { return lang; },
    onChange: (fn) => listeners.push(fn),
  };

  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

  // ?lang=ar or ?lang=en in a shared link is remembered too
  const fromUrl = new URLSearchParams(location.search).get("lang");
  fromUrl ? setLang(fromUrl) : apply();

  /* ---------- mobile menu ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-links");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });

  /* ---------- subtle reveal on scroll ---------- */
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.replace("will-reveal", "is-visible");
        io.unobserve(entry.target);
      });
    });
    document.querySelectorAll(".reveal").forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add("will-reveal");
      io.observe(el);
    });
  }
})();
