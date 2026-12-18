/* Home: introduction and current command staff */
NEX.registerView({
  id: "home", label: "Home",
  render(q) {
    const D = NEX.data, secs = D.staffSections;
    const card = (s, i) => {
      const ini = s[0].replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase();
      const rb = String(s[5] || s[0]).replace(/"/g, "");
      const av = s[3] ? `<img class="avatar" src="${s[3]}" alt="" onerror="this.outerHTML='<div class=avatar>${ini}</div>'">` : `<div class="avatar" data-rbx="${rb}" title="Roblox avatar headshot">${ini}</div>`;
      return `<div class="tile staff" data-edit="s|${i}">${av}<div class="who2"><h4>${s[0]}</h4><span class="role">${s[1]}</span>${s[2] ? `<p>${s[2]}</p>` : ""}</div></div>`;
    };
    let body = "";
    secs.forEach((name, si) => {
      const members = D.staff.map((s, i) => [s, i]).filter(([s]) => (secs.includes(s[4]) ? s[4] : secs[0]) === name && NEX.matches(s.slice(0, 3).join(" ") + " " + name, q));
      if (q && !members.length) return;
      body += `<div class="sec-label" data-sec="${si}"><span>${name}</span></div>` +
        (members.length ? `<div class="grid md staff-grid">${members.map(([s, i]) => card(s, i)).join("")}</div>` : `<p class="note">No one is listed in this section yet.</p>`);
    });
    if (!body) return q ? "" : `<p class="note">No staff sections yet.</p>`;
    const hero = q ? "" : `<section class="hero-band"><span class="eyebrow">Naval Exchange Command and Administration Department</span><h2>Naval Exchange Regulations</h2><p>The current rules for wearing uniforms, ribbons, medals, warfare devices and badges in RDA's United States Navy. Choose a section from the menu or search every regulation.</p></section>`;
    return hero + body;
  }
});
