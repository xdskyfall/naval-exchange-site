(function () {
  let filter = "All";
  const FILTERS = ["All", "Ribbon", "Medal", "OPNAV+", "OCJCS+", "RDA", "Major Command+", "Minor Command+", "Pre 2023"];
  NEX.actions.awardFilter = value => { filter = value; };
  NEX.registerView({
    id: "aw", label: "Awards", desc: "Ribbons and medals in order of precedence, filterable by type and authority.",
    count: () => NEX.data.awards.length, unit: "awards",
    render(q) {
      const rows = NEX.data.awards.filter(a =>
        (filter === "All" || (a[3] + "," + a[4]).includes(filter)) && NEX.matches(a.slice(0, 5).join(" "), q));
      let html = "", last = "", open = false;
      rows.forEach(a => {
        if (a[1] !== last) { if (open) html += "</div>"; last = a[1]; open = true; html += `<div class="sec-label">${a[1]}</div><div class="grid sm">`; }
        html += NEX.tile.item({ ed: "a|" + NEX.data.awards.indexOf(a), art: a[5], rank: a[0], title: a[2], tags: [{ text: a[3] }, { text: a[4] }] });
      });
      if (open) html += "</div>";
      const chips = FILTERS.map(f => `<button class="${f === filter ? "on" : ""}" data-action="awardFilter" data-value="${f}">${f}</button>`).join("");
      return NEX.tile.header("Awards & Order of Precedence", `Highest to lowest precedence. ${rows.length} awards shown.`) + `<div class="chips">${chips}</div>` + html;
    }
  });
})();
