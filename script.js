(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) {
    console.error("SITE_CONFIG missing. Load config.js before script.js");
    return;
  }

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function setHtml(id, html) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }

  /* Document title */
  document.title = `${cfg.businessName} · Interiors`;

  /* Hero backgrounds */
  const hero = $("#hero");
  if (hero) {
    hero.style.setProperty("--hero-desktop", `url('${esc(cfg.heroDesktopImage)}')`);
    hero.style.setProperty("--hero-mobile", `url('${esc(cfg.heroMobileImage)}')`);
  }

  /* Nav */
  setText("nav-brand", cfg.businessName);
  const L = cfg.labels || {};
  const nav = L.nav || {};
  setText("nav-cta", nav.cta || "Start a project");

  const navLinks = [
    ["#services", nav.services],
    ["#about", nav.about],
    ["#gallery", nav.gallery],
    ["#testimonials", nav.testimonials],
    ["#contact", nav.contact],
  ];
  $$("#nav-menu a").forEach((a, i) => {
    const pair = navLinks[i];
    if (pair) {
      a.setAttribute("href", pair[0]);
      a.textContent = pair[1] || "";
    }
  });

  /* Hero copy */
  setText("hero-eyebrow", cfg.businessName);
  setText("hero-title", cfg.heroHeading);
  setText("hero-tagline", cfg.tagline);
  setText("hero-cta", cfg.heroButtonText);

  /* Sections */
  const S = L.sections || {};
  setText("services-title", S.servicesTitle || "");
  setText("services-lead", S.servicesLead || "");
  setText("about-title", S.aboutTitle || "");
  setText("gallery-title", S.galleryTitle || "");
  setText("gallery-lead", S.galleryLead || "");
  setText("testimonials-title", S.testimonialsTitle || "");
  setText("testimonials-lead", S.testimonialsLead || "");
  setText("contact-title", S.contactTitle || "");

  /* About */
  const aboutParas = String(cfg.about || "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  setHtml(
    "about-body",
    aboutParas.map((p) => `<p>${esc(p)}</p>`).join("")
  );

  /* Services */
  const servicesGrid = $("#services-grid");
  if (servicesGrid) {
    servicesGrid.innerHTML = (cfg.services || [])
      .map(
        (s) => `
      <article class="service-card">
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.description)}</p>
      </article>`
      )
      .join("");
  }

  /* Gallery + lightbox */
  const galleryGrid = $("#gallery-grid");
  const lightbox = $("#lightbox");
  const lightboxImg = $("#lightbox-img");
  const lightboxClose = $("#lightbox-close");

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.hidden = true;
    lightboxImg.removeAttribute("src");
    lightboxImg.alt = "";
    document.body.style.overflow = "";
  }

  if (galleryGrid) {
    galleryGrid.innerHTML = (cfg.gallery || [])
      .map(
        (g, i) => `
      <button type="button" class="gallery-item" data-gallery-index="${i}" aria-label="Open image ${i + 1}">
        <img src="${esc(g.src)}" alt="${esc(g.alt || "")}" loading="lazy" />
      </button>`
      )
      .join("");

    galleryGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".gallery-item");
      if (!btn) return;
      const img = btn.querySelector("img");
      if (img) openLightbox(img.src, img.alt);
    });
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
  });

  /* Testimonials */
  const track = $("#testimonials-track");
  if (track) {
    track.innerHTML = (cfg.testimonials || [])
      .map(
        (t) => `
      <article class="testimonial-card">
        <p class="testimonial-quote">${esc(t.quote)}</p>
        <p class="testimonial-author">${esc(t.author)}</p>
        <p class="testimonial-role">${esc(t.role)}</p>
      </article>`
      )
      .join("");
  }

  /* CTA */
  setText("cta-title", cfg.ctaHeading);
  setText("cta-sub", cfg.ctaSubtext);
  setText("cta-button", cfg.ctaButtonText);

  /* Contact */
  const C = L.contact || {};
  setText("label-phone", C.phone || "");
  setText("label-address", C.address || "");
  setText("label-hours", C.hours || "");

  const phoneEl = $("#contact-phone");
  if (phoneEl) {
    phoneEl.textContent = cfg.phone;
    phoneEl.href = `tel:${String(cfg.phoneTel || cfg.phone).replace(/\s+/g, "")}`;
  }
  setText("contact-address", cfg.address);
  setText("contact-hours", cfg.timing);
  setText("contact-lead", cfg.contactIntro || "");

  /* Footer */
  setText("footer-brand", cfg.businessName);
  setText("footer-note", cfg.footerNote || "");

  /* WhatsApp */
  const wa = $("#wa-float");
  if (wa) {
    wa.href = `https://wa.me/${encodeURIComponent(String(cfg.whatsappDigits).replace(/\D/g, ""))}`;
  }

  /* Mobile nav */
  const navToggle = $("#nav-toggle");
  const navMenu = $("#nav-menu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navMenu.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Smooth scroll for same-page links */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    if (!id || id === "#") return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    if (navMenu) {
      navMenu.classList.remove("is-open");
      if (navToggle) navToggle.setAttribute("aria-expanded", "false");
    }
  });
})();
