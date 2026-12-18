/* App shell: tabs, search, rendering and event delegation */
(function () {
  const nav = document.getElementById("nav"), main = document.getElementById("main"), search = document.getElementById("q");
  const all = NEX.views;
  let current = NEX.views[0].id;
  NEX.actions.openView = id => { current = id; window.scrollTo({ top: 0 }); };

  all.forEach(v => {
    const b = document.createElement("button");
    b.textContent = v.label; b.dataset.id = v.id;
    b.onclick = () => { current = v.id; render(); };
    nav.appendChild(b);
  });

  function render() {
    const q = search.value.toLowerCase().trim();
    nav.querySelectorAll("button[data-id]").forEach(b => b.classList.toggle("on", b.dataset.id === current));
    const view = all.find(v => v.id === current);
    const html = view.render(q);
    main.innerHTML = (html || "<p>No matching regulations.</p>");
    NEX.currentView = current;
    if (NEX.afterRender) NEX.afterRender(main);
  }

  main.addEventListener("click", e => {
    const el = e.target.closest("[data-action]");
    if (!el || !NEX.actions[el.dataset.action]) return;
    NEX.actions[el.dataset.action](el.dataset.value);
    render();
  });
  search.addEventListener("input", render);
  NEX.rerender = render;

  
  render();
  
})();
