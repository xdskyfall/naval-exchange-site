/* Staff avatars: default to the Roblox avatar headshot of the staff member's Roblox username */
(function () {
  const KEY = "nex_rbx", TTL = 12 * 3600 * 1000, memo = {};
  const cache = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } };
  const save = c => { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} };
  const USERS = "https://users.roproxy.com/v1/usernames/users", THUMBS = "https://thumbnails.roproxy.com/v1/users/avatar-headshot";
  async function lookup(name) {
    let id = /^\d+$/.test(name) ? name : null;
    if (!id) {
      const r = await fetch(USERS, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ usernames: [name], excludeBannedUsers: false }) });
      const j = await r.json(); id = j.data && j.data[0] && j.data[0].id; if (!id) throw new Error("unknown user");
    }
    const t = await (await fetch(`${THUMBS}?userIds=${id}&size=150x150&format=Png&isCircular=false`)).json();
    const url = t.data && t.data[0] && t.data[0].imageUrl; if (!url) throw new Error("no headshot");
    return url;
  }
  function headshot(name) {
    const key = name.toLowerCase(), c = cache();
    if (c[key] && Date.now() - c[key].t < TTL) return Promise.resolve(c[key].u);
    if (!memo[key]) memo[key] = lookup(name).then(u => { const cc = cache(); cc[key] = { u, t: Date.now() }; save(cc); return u; }).catch(e => { delete memo[key]; throw e; });
    return memo[key];
  }
  const prev = NEX.afterRender;
  NEX.afterRender = function (main) {
    if (prev) prev(main);
    main.querySelectorAll(".avatar[data-rbx]").forEach(el => {
      const name = el.dataset.rbx.trim(); if (!name) return;
      headshot(name).then(url => {
        if (!el.isConnected) return;
        const img = new Image(); img.className = "avatar"; img.alt = ""; img.draggable = false; img.title = "Roblox avatar headshot";
        img.onload = () => { if (el.isConnected) el.replaceWith(img); };
        img.src = url;
      }).catch(() => {});
    });
  };
})();
