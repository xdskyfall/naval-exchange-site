NEX.registerView({
  id: "pr", label: "Prices", desc: "Current uniform prices and availability.",
  count: () => NEX.data.prices.length, unit: "items",
  render(q) {
    const tiles = NEX.data.prices.filter(p => NEX.matches(p[0], q))
      .map(p => NEX.tile.item({ ed: "p|" + NEX.data.prices.indexOf(p), title: p[0], price: p[1] + " Robux", tags: [{ text: p[2] ? "Available" : "Not available", cls: p[2] ? "ok" : "no" }] })).join("");
    return tiles ? NEX.tile.header("Current Uniform Prices") + `<div class="grid sm">${tiles}</div>` : "";
  }
});
