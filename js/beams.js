// Hero arka planındaki lazer ışınları.
// Masaüstü: 6 ışın / 30 fps · Mobil: 3 ışın / 20 fps, piksel oranı 1.
// Sekme arka plandayken ya da hero ekran dışındayken durur.
// prefers-reduced-motion açıksa tek bir sabit kare çizilir.
(() => {
  const canvas = document.querySelector(".hero-beams");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  const hero = canvas.parentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const small = matchMedia("(max-width: 767px), (pointer: coarse)");

  // pembe (logodaki lazer), mor, mavi, sarı (çok düşük dozda)
  const COLORS = ["255,46,126", "168,92,255", "80,150,255", "255,46,126", "190,90,255", "255,229,0"];
  let beams = [], w = 0, h = 0, fps = 30, raf = 0, last = 0;
  let pageVisible = !document.hidden, onScreen = true;

  // Sabit tohumlu rastgele: her yüklemede aynı kompozisyon
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  function setup() {
    const isSmall = small.matches;
    const dpr = Math.min(window.devicePixelRatio || 1, isSmall ? 1 : 1.5);
    w = hero.clientWidth;
    h = hero.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fps = isSmall ? 20 : 30;
    seed = 7;
    const n = isSmall ? 3 : 6;
    beams = Array.from({ length: n }, (_, i) => ({
      // Işınlar ağırlıkla sağ tarafta; yazı sol tarafta kalır
      x: w * (isSmall ? 0.3 + rnd() * 0.7 : 0.4 + rnd() * 0.65),
      y: h * (-0.1 + rnd() * 1.2),
      base: (i % 2 ? -1 : 1) * (0.25 + rnd() * 0.9),
      amp: 0.05 + rnd() * 0.09,
      speed: (Math.PI * 2) / (22 + rnd() * 26), // bir salınım 22–48 sn
      phase: rnd() * Math.PI * 2,
      color: COLORS[i % COLORS.length],
      alpha: COLORS[i % COLORS.length] === "255,229,0" ? 0.45 : 0.75 + rnd() * 0.25,
      width: 1.3 + rnd() * 0.9,
    }));
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    const L = Math.hypot(w, h);
    for (const b of beams) {
      const a = b.base + Math.sin(t * b.speed + b.phase) * b.amp;
      const dx = Math.cos(a) * L, dy = Math.sin(a) * L;
      const x1 = b.x - dx, y1 = b.y - dy, x2 = b.x + dx, y2 = b.y + dy;
      // Parlak bölüm ışın boyunca yavaşça kayar
      const mid = 0.5 + Math.sin(t * b.speed * 0.6 + b.phase * 2) * 0.16;
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0, `rgba(${b.color},0)`);
      g.addColorStop(mid - 0.32, `rgba(${b.color},0)`);
      g.addColorStop(mid, `rgba(${b.color},${b.alpha})`);
      g.addColorStop(mid + 0.32, `rgba(${b.color},0)`);
      g.addColorStop(1, `rgba(${b.color},0)`);
      ctx.strokeStyle = g;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      // geniş ve soluk hale (parıltı) + ince çekirdek
      ctx.globalAlpha = 0.22;
      ctx.lineWidth = b.width * 10;
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.lineWidth = b.width;
      ctx.stroke();
    }
    ctx.globalCompositeOperation = "source-over";
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (now - last < 1000 / fps) return;
    last = now;
    draw(now / 1000);
  }
  function start() {
    if (raf || reduce.matches || !pageVisible || !onScreen) return;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
  }
  function refresh() {
    stop();
    setup();
    draw(reduce.matches ? 14 : performance.now() / 1000);
    start();
  }

  document.addEventListener("visibilitychange", () => {
    pageVisible = !document.hidden;
    pageVisible ? start() : stop();
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      onScreen ? start() : stop();
    }).observe(hero);
  }
  let rt;
  let lastW = window.innerWidth;
  window.addEventListener("resize", () => {
    // mobilde adres çubuğu yüksekliği değişince yeniden kurma, sadece genişlik değişince
    if (Math.abs(window.innerWidth - lastW) < 2 && Math.abs(hero.clientHeight - h) < 120) return;
    lastW = window.innerWidth;
    clearTimeout(rt);
    rt = setTimeout(refresh, 200);
  });
  reduce.addEventListener?.("change", refresh);

  refresh();
})();
