/* Animation triggers: replay entrance only when the page changes, and count up the stats */
(function () {
  const prev = NEX.afterRender; let last = null;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  NEX.afterRender = function (main) {
    if (prev) prev(main);
    if (NEX.currentView === last) return;
    last = NEX.currentView;
    main.classList.remove("anim"); void main.offsetWidth; main.classList.add("anim");
    if (reduce) return;
    main.querySelectorAll(".stat b").forEach(el => {
      const target = parseInt(el.textContent, 10); if (!target) return;
      const t0 = performance.now(), dur = 900;
      (function tick(now) { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(target * e); if (p < 1) requestAnimationFrame(tick); })(t0);
    });
  };
})();
