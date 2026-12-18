NEX.registerView({
  id: "dev", label: "Warfare Devices", desc: "Warfare qualification devices and insignia.",
  count: () => NEX.data.devices.length, unit: "devices",
  render(q) {
    const tiles = NEX.data.devices.filter(d => NEX.matches(d.slice(0, 2).join(" "), q))
      .map(d => NEX.tile.item({ ed: "d|" + NEX.data.devices.indexOf(d), art: d[2], title: d[0], tags: d[1].split(", ").map(t => ({ text: t })) })).join("");
    return tiles ? NEX.tile.header("Warfare Devices") + `<div class="grid sm">${tiles}</div>` : "";
  }
});
