// Nasıl Oynanır: puanlama animasyonu.
// Yeşil lazer sırayla göğüs (+200), sırt (+100), silah (+50) sensörüne gider; sonra
// "vuruldu" durumunda yeleğin ışıkları söner ve 7'den geri sayılır (gösterim için hızlandırılmış). Döngü tekrar eder.
// Ekran dışında / sekme arka plandayken durur; prefers-reduced-motion'da sabit görünür.
(() => {
  const fig = document.querySelector(".scoring");
  if (!fig) return;
  const status = fig.querySelector(".score-status");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");

  const steps = [
    { s: "0", t: "Sensörler yanıyor, oyun başladı.", d: 1300 },
    { s: "1", t: "Göğüs sensörüne isabet: +200", d: 1800 },
    { s: "2", t: "Sırt sensörüne isabet: +100", d: 1800 },
    { s: "3", t: "Silah sensörüne isabet: +50", d: 1800 },
    { s: "4", t: "", d: 0, countdown: true },
  ];
  let i = 0, timer = 0, running = false, onScreen = true;
  let count = 0;

  function show(step) {
    fig.dataset.step = step.s;
    status.textContent = step.t || "\u00a0";
  }

  function tick() {
    const step = steps[i];
    if (step.countdown) {
      // Vuruldu: 7 → 1, her saniye ~0,4 sn'de gösterilir
      if (count === 0) {
        fig.dataset.step = "4";
        count = 7;
      }
      status.textContent = `Vuruldu! Yeleğin ışıkları söndü: ${count} sn`;
      count -= 1;
      if (count === 0) {
        i = 0;
        timer = setTimeout(tick, 450);
      } else {
        timer = setTimeout(tick, 420);
      }
      return;
    }
    show(step);
    i = (i + 1) % steps.length;
    timer = setTimeout(tick, step.d);
  }

  function start() {
    if (running || reduce.matches || document.hidden || !onScreen) return;
    running = true;
    tick();
  }
  function stop() {
    running = false;
    clearTimeout(timer);
  }
  function applyMotion() {
    stop();
    if (reduce.matches) {
      fig.dataset.step = "static";
      status.textContent = "Göğüs 200 · Sırt 100 · Silah 50";
    } else {
      i = 0;
      count = 0;
      start();
    }
  }

  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      onScreen ? start() : stop();
    }).observe(fig);
  }
  reduce.addEventListener?.("change", applyMotion);
  applyMotion();
})();
