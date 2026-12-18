NEX.registerView({
  id: "acc", label: "Accessories", desc: "Ribbon and medal devices, watches and tattoos.",
  count: () => 2, unit: "modules",
  render(q) {
    const html = ["Ribbon & Medal Devices", "Accessories & Appearance"].map(n => NEX.ruleGroup(n, q)).join("");
    return html ? NEX.tile.header("Accessories") + `<div class="grid groups">${html}</div>` : "";
  }
});
