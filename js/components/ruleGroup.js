/* Collapsible module of rule cards */
NEX.ruleGroup = function (name, query) {
  const rules = NEX.data.uniforms.rules[name];
  let cards = "";
  rules.forEach(([title, lines, images], idx) => {
    if (!NEX.matches(name + title + lines.join(" "), query)) return;
    cards += `<div class="card" data-edit="r|${encodeURIComponent(name)}|${idx}"><h4>${title}</h4><ul>${lines.map(l => `<li>${l}</li>`).join("")}</ul>${NEX.media.gallery(images)}</div>`;
  });
  if (!cards) return "";
  return `<details class="grp" data-g="${encodeURIComponent(name)}"${query || (NEX.editing && NEX.editing()) ? " open" : ""}><summary>${name}<span class="cnt">${rules.length} sections</span></summary><div class="gb"><div class="cards">${cards}</div></div></details>`;
};
