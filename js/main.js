// Ortak etkileşimler: mobil menü, scroll-reveal, sabit arama butonu, animasyon duraklatma.
(() => {
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasIO = "IntersectionObserver" in window;

  // ── Mobil menü ──
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    const label = toggle.querySelector(".menu-label");
    const setOpen = (open, focusBack) => {
      root.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      if (label) label.textContent = open ? "Kapat" : "Menü";
      if (open) nav.querySelector("a")?.focus();
      else if (focusBack) toggle.focus();
    };
    toggle.addEventListener("click", () => setOpen(!root.classList.contains("nav-open")));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && root.classList.contains("nav-open")) setOpen(false, true);
    });
    // Masaüstüne geçilirse menüyü kapat
    matchMedia("(min-width: 1024px)").addEventListener?.("change", (e) => e.matches && setOpen(false));
  }

  // ── Scroll-reveal: içerik JS olmadan da görünür; sınıf sadece burada eklenir ──
  if (hasIO && !reduce) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    const vh = window.innerHeight;
    document.querySelectorAll(".reveal").forEach((el) => {
      if (el.getBoundingClientRect().top < vh) el.classList.add("is-in");
      else io.observe(el);
    });
    root.classList.add("reveal-on");
  }

  // ── Sayfadaki ana butonlar görünürken alttaki sabit arama butonunu gizle ──
  const primary = document.querySelector("[data-primary-cta]");
  if (hasIO && primary) {
    new IntersectionObserver(([e]) => {
      document.body.classList.toggle("cta-visible", e.isIntersecting);
    }).observe(primary);
  }

  // ── CSS animasyonlarını duraklat: sekme arka planda ya da öğe ekran dışında ──
  const syncHidden = () => root.classList.toggle("anim-paused", document.hidden);
  document.addEventListener("visibilitychange", syncHidden);
  syncHidden();
  if (hasIO) {
    const off = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.classList.toggle("is-offscreen", !e.isIntersecting);
    });
    document.querySelectorAll("[data-anim]").forEach((el) => off.observe(el));
  }
})();
