NEX.registerView({
  id: "uni", label: "Uniforms", desc: "Dress, service and working uniforms with placement rules and diagrams.",
  count: () => Object.keys(NEX.data.uniforms.rules).length - 2, unit: "uniform modules",
  render(q) {
    let html = "";
    NEX.data.uniforms.categories.forEach(([heading, names]) => {
      const groups = names.map(n => NEX.ruleGroup(n, q)).join("");
      if (groups) html += `<div class="sec-label">${heading}</div><div class="grid groups">${groups}</div>`;
    });
    return html ? NEX.tile.header("Uniforms", "Select a uniform to expand its rules and reference diagrams.") + html : "";
  }
});
