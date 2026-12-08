/* ==========================================================
   صفحة دراسة الحالة — مكوّنات قابلة لإعادة الاستخدام
   (بدون أي مكتبات خارجية)
   ========================================================== */
(function () {
  "use strict";

  const root = document.getElementById("main");
  const params = new URLSearchParams(location.search);
  const source = (window.PROJECTS || {})[params.get("p")];
  const { t, onChange } = window.I18n;
  const isRtl = () => document.documentElement.dir === "rtl";
  const arrows = () => (isRtl() ? { prev: "›", next: "‹", back: "→" } : { prev: "‹", next: "›", back: "←" });

  /** يحوّل كل { ar, en } في بيانات المشروع إلى نص اللغة الحالية */
  function localize(value) {
    if (Array.isArray(value)) return value.map(localize);
    if (value && typeof value === "object") {
      if ("ar" in value && "en" in value) return value[window.I18n.lang];
      return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(v)]));
    }
    return value;
  }

  /* ---------- أدوات مساعدة ---------- */
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const hasItems = (v) => (Array.isArray(v) ? v.length > 0 : Boolean(v));

  /* ---------- المكوّنات ---------- */

  /** إطار هاتف يعرض لقطة بنسبتها الأصلية دون تمدد */
  function phoneFrame(shot, index, { eager = false, button = true } = {}) {
    const img = `<img src="${esc(shot.src)}" width="${shot.width}" height="${shot.height}"
        alt="${esc(shot.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'} />`;
    const screen = `<span class="phone-screen">${img}</span>`;
    return button
      ? `<button type="button" class="phone phone-btn" data-shot="${index}"
           aria-label="${esc(t("case.zoom"))}: ${esc(shot.caption)}">${screen}</button>`
      : `<div class="phone">${screen}</div>`;
  }

  function section(id, title, body) {
    return `
      <section class="section" aria-labelledby="${id}-title">
        <h2 class="section-title" id="${id}-title">
          ${esc(title)}
        </h2>
        ${body}
      </section>`;
  }

  const tagList = (tags) =>
    `<div class="tags tags-flat" dir="ltr">${tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`;

  const paragraphs = (list) => (Array.isArray(list) ? list : [list]).map((p) => `<p>${esc(p)}</p>`).join("");

  /* ---------- الأقسام ---------- */
  function renderHero(p) {
    const shots = p.heroShots.map((id) => p.shots.findIndex((s) => s.id === id)).filter((i) => i >= 0);
    return `
      <a class="back-link" href="index.html#projects">
        <span aria-hidden="true">${arrows().back}</span> ${esc(t("case.back"))}
      </a>

      <header class="hero project-hero">
        <div class="hero-info">
          <span class="hero-badge">${esc(p.kind)}</span>
          <h1 class="name"><bdi>${esc(p.title)}</bdi></h1>
          <p class="project-tagline">${esc(p.tagline)}</p>
          <p class="card-text">${esc(p.summary)}</p>
          ${tagList(p.tags)}
          <a class="btn btn-primary" href="#gallery-title">${esc(t("case.gallery"))}</a>
        </div>
        <div class="hero-phones" aria-label="${esc(t("case.heroShots"))}">
          ${shots.map((i, n) => phoneFrame(p.shots[i], i, { eager: true }).replace('class="phone', `class="phone hero-phone hero-phone-${n + 1}`)).join("")}
        </div>
      </header>`;
  }

  function renderOverview(p) {
    return section("overview", t("case.overview"), `<div class="panel bio">${paragraphs(p.overview)}</div>`);
  }

  function renderProblemSolution(p) {
    if (!p.problem && !p.solution) return "";
    const box = (cls, label, text) =>
      text ? `<article class="card"><h3 class="card-title">${label}</h3><p class="card-text">${esc(text)}</p></article>` : "";
    return section("ps", t("case.ps"), `<div class="grid grid-2">${box("", esc(t("case.problem")), p.problem)}${box("", esc(t("case.solution")), p.solution)}</div>`);
  }

  function renderFeatures(p) {
    if (!hasItems(p.features)) return "";
    const cards = p.features
      .map((f) => `<article class="card"><h3 class="card-title">${esc(f.title)}</h3><p class="card-text">${esc(f.text)}</p></article>`)
      .join("");
    return section("features", t("case.features"), `<div class="grid grid-3">${cards}</div>`);
  }

  function renderRole(p) {
    if (!p.role) return "";
    const items = p.role.items.map((i) => `<li>${esc(i)}</li>`).join("");
    return section("role", t("case.role"),
      `<article class="card"><h3 class="card-title">${esc(p.role.title)}</h3><ul class="card-list">${items}</ul></article>`);
  }

  function renderTech(p) {
    if (!hasItems(p.tech)) return "";
    return section("tech", t("case.tech"),
      `<ul class="skills-list" dir="ltr">${p.tech.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`);
  }

  function renderUx(p) {
    if (!hasItems(p.ux)) return "";
    const cards = p.ux
      .map((u) => `<article class="card"><h3 class="card-title">${esc(u.title)}</h3><p class="card-text">${esc(u.text)}</p></article>`)
      .join("");
    // شريط تمرير لأهم الشاشات
    const slides = (p.uxShots || [])
      .map((id) => p.shots.findIndex((s) => s.id === id))
      .filter((i) => i >= 0)
      .map((i) => `<figure class="slide">${phoneFrame(p.shots[i], i)}<figcaption>${esc(p.shots[i].caption)}</figcaption></figure>`)
      .join("");
    const carousel = `
      <div class="carousel" role="region" aria-roledescription="carousel" aria-label="${esc(t("case.screens"))}">
        <button type="button" class="carousel-btn" data-dir="-1" aria-label="${esc(t("case.prev"))}">${arrows().prev}</button>
        <div class="carousel-track" tabindex="0">${slides}</div>
        <button type="button" class="carousel-btn" data-dir="1" aria-label="${esc(t("case.next"))}">${arrows().next}</button>
      </div>`;
    return section("ux", t("case.ux"), `${carousel}<div class="grid grid-2">${cards}</div>`);
  }

  function renderGallery(p) {
    const items = p.shots
      .map((s, i) => `<figure class="gallery-item">${phoneFrame(s, i)}<figcaption>${esc(s.caption)}</figcaption></figure>`)
      .join("");
    return section("gallery", t("case.gallery"), `<div class="gallery">${items}</div>`);
  }

  function renderChallenges(p) {
    if (!hasItems(p.challenges)) return "";
    const cards = p.challenges
      .map((c) => `<article class="card"><h3 class="card-title">${esc(c.title)}</h3>
        <p class="card-text"><strong>${esc(t("case.challenge"))}:</strong> ${esc(c.challenge)}</p>
        <p class="card-text"><strong>${esc(t("case.solution"))}:</strong> ${esc(c.solution)}</p></article>`)
      .join("");
    return section("challenges", t("case.challenges"), `<div class="grid grid-2">${cards}</div>`);
  }

  /* ---------- مكبّر الصور (Lightbox) ---------- */
  function createLightbox(shots) {
    const dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.setAttribute("aria-label", t("case.preview"));
    dlg.innerHTML = `
      <button type="button" class="lb-btn lb-close" aria-label="${esc(t("case.close"))}">✕</button>
      <button type="button" class="lb-btn lb-prev" aria-label="${esc(t("case.prev"))}">${arrows().prev}</button>
      <figure class="lb-figure">
        <img class="lb-img" alt="" />
        <figcaption class="lb-caption"></figcaption>
      </figure>
      <button type="button" class="lb-btn lb-next" aria-label="${esc(t("case.next"))}">${arrows().next}</button>`;
    document.body.appendChild(dlg);

    const img = dlg.querySelector(".lb-img");
    const cap = dlg.querySelector(".lb-caption");
    let current = 0;
    let opener = null;

    function show(i) {
      current = (i + shots.length) % shots.length;
      const s = shots[current];
      img.src = s.src;
      img.width = s.width;
      img.height = s.height;
      img.alt = s.alt;
      cap.textContent = `${s.caption} — \u2066${current + 1} / ${shots.length}\u2069`;
    }

    const open = (i, from) => { opener = from || null; show(i); if (!dlg.open) dlg.showModal(); };
    const step = (d) => show(current + d);

    dlg.querySelector(".lb-close").addEventListener("click", () => dlg.close());
    dlg.querySelector(".lb-next").addEventListener("click", () => step(1));
    dlg.querySelector(".lb-prev").addEventListener("click", () => step(-1));
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // النقر على الخلفية
    dlg.addEventListener("close", () => opener && opener.focus());
    dlg.addEventListener("keydown", (e) => {
      // في RTL السهم الأيسر = التالي، وفي LTR العكس
      const forward = isRtl() ? "ArrowLeft" : "ArrowRight";
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        step(e.key === forward ? 1 : -1);
      }
    });

    // سحب باللمس
    let x0 = null;
    dlg.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) step((dx < 0) !== isRtl() ? 1 : -1);
      x0 = null;
    });

    return { open, destroy: () => dlg.remove() };
  }

  /* ---------- شريط التمرير ---------- */
  function initCarousels() {
    document.querySelectorAll(".carousel").forEach((c) => {
      const track = c.querySelector(".carousel-track");
      c.querySelectorAll(".carousel-btn").forEach((b) =>
        b.addEventListener("click", () => {
          const step = track.clientWidth * 0.8;
          // في RTL قيمة scrollLeft سالبة، لذلك تنعكس إشارة الاتجاه
          track.scrollBy({ left: (isRtl() ? -1 : 1) * Number(b.dataset.dir) * step, behavior: "smooth" });
        })
      );
    });
  }

  /* ---------- التشغيل ---------- */
  let lightbox = null;

  function renderNotFound() {
    document.title = `${t("case.notFound")} | ${t("brand")}`;
    root.innerHTML = `
      <section class="section">
        <h1 class="section-title">${esc(t("case.notFound"))}</h1>
        <p class="card-text">${esc(t("case.notFoundText"))}</p>
        <a class="btn btn-primary" href="index.html#projects">${esc(t("case.back"))}</a>
      </section>`;
  }

  function render() {
    if (!source) return renderNotFound();
    const p = localize(source);

    document.title = `${p.title} — ${t("case.docTitle")} | ${t("brand")}`;
    document.querySelector('meta[name="description"]').content = p.summary;

    root.innerHTML = [
      renderHero(p),
      renderOverview(p),
      renderProblemSolution(p),
      renderFeatures(p),
      renderRole(p),
      renderTech(p),
      renderUx(p),
      renderGallery(p),
      renderChallenges(p),
      `<div class="project-end"><a class="btn" href="index.html#projects">${esc(t("case.back"))}</a></div>`,
      `<footer class="footer"><p>${esc(t("footer"))}</p></footer>`,
    ].join("");

    if (lightbox) lightbox.destroy();
    lightbox = createLightbox(p.shots);
    initCarousels();
  }

  root.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-shot]");
    if (btn) lightbox.open(Number(btn.dataset.shot), btn);
  });

  onChange(render); // إعادة الرسم فوراً عند تبديل اللغة
  render();
})();
