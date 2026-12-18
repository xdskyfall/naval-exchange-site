NEX.registerView({
  id: "bd", label: "Badges", desc: "Command pins, identification and law-enforcement badges.",
  count: () => NEX.data.badges.length, unit: "badges",
  render(q) {
    const tiles = NEX.data.badges.filter(b => NEX.matches(b.slice(0, 2).join(" "), q))
      .map(b => NEX.tile.item({ ed: "b|" + NEX.data.badges.indexOf(b), art: b[2], title: b[0], tags: [{ text: b[1] }] })).join("");
    return tiles ? NEX.tile.header("Badges") + `<div class="grid sm">${tiles}</div>` : "";
  }
});
