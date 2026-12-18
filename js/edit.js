/* Edit mode: gated by an access code. Changes are saved in this browser only. */
(function () {
  const HASH = "a4c4e69ddd46c3be03e59b67fed5a6b225188a0cb3500b24017fa828c379a51c", STORE = "nex_edits", FLAG = "nex_edit_on";
  const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const D = NEX.data;
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || "null");
    if (saved) { if (saved.rules) D.uniforms.rules = saved.rules; ["awards", "devices", "badges", "prices", "staff", "staffSections"].forEach(k => { if (saved[k]) D[k] = saved[k]; }); }
  } catch (e) {}
  let on = sessionStorage.getItem(FLAG) === "1";
  NEX.editing = () => on;
  const persist = () => {
    try { localStorage.setItem(STORE, JSON.stringify({ rules: D.uniforms.rules, awards: D.awards, devices: D.devices, badges: D.badges, prices: D.prices, staff: D.staff, staffSections: D.staffSections })); }
    catch (e) { alert("Browser storage is full, so this edit could not be saved. Use smaller images or paste links, and use Export changes to keep a copy."); }
  };
  function readImage(file, max) {
    return new Promise((res, rej) => {
      if (!/^image\//.test(file.type)) return rej(new Error("not an image"));
      const fr = new FileReader();
      fr.onerror = rej;
      fr.onload = () => {
        if (file.type === "image/svg+xml" || file.type === "image/gif") return res(fr.result);
        const img = new Image();
        img.onerror = rej;
        img.onload = () => {
          const s = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas");
          c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          res(file.type === "image/png" || file.type === "image/webp" ? c.toDataURL("image/png") : c.toDataURL("image/jpeg", 0.85));
        };
        img.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }
  async function sha(s) { const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, "0")).join(""); }
  const lines = t => t.split("\n").map(x => x.trim()).filter(Boolean);
  const num = v => (v !== "" && !isNaN(v) ? Number(v) : v);

  const SCHEMAS = {
    r: { label: "Rule card", fields: [["title", "Title", "text"], ["lines", "Rules (one per line)", "area"], ["imgs", "Image URLs (one per line)", "area"]] },
    a: { label: "Award", fields: [["rank", "Precedence rank", "text"], ["section", "Section", "text"], ["name", "Award name", "text"], ["type", "Type", "text"], ["by", "Awarded by", "text"], ["img", "Image URL", "text"]] },
    d: { label: "Warfare device", fields: [["name", "Device name", "text"], ["type", "Type", "text"], ["img", "Image URL", "text"]] },
    b: { label: "Badge", fields: [["name", "Badge name", "text"], ["by", "Awarded by", "text"], ["img", "Image URL", "text"]] },
    s: { label: "Staff member", fields: [["name", "Name", "text"], ["title", "Title / role", "text"], ["note", "Note (optional)", "text"], ["section", "Section", "select"], ["roblox", "Roblox username or user ID (blank uses the name above)", "text"], ["img", "Custom photo (optional, replaces the Roblox headshot)", "text"]] },
    p: { label: "Price", fields: [["name", "Uniform", "text"], ["price", "Price (Robux)", "text"], ["avail", "Available for purchase", "check"]] }
  };
  function getRecord(kind, ref) {
    if (kind === "r") { const r = D.uniforms.rules[ref.g][ref.i]; return r ? { title: r[0], lines: r[1].join("\n"), imgs: (r[2] || []).join("\n") } : { title: "", lines: "", imgs: "" }; }
    if (kind === "a") { const r = D.awards[ref.i] || ["", "", "", "", "", ""]; return { rank: r[0], section: r[1], name: r[2], type: r[3], by: r[4], img: r[5] }; }
    if (kind === "d") { const r = D.devices[ref.i] || ["", "", ""]; return { name: r[0], type: r[1], img: r[2] }; }
    if (kind === "b") { const r = D.badges[ref.i] || ["", "", ""]; return { name: r[0], by: r[1], img: r[2] }; }
    if (kind === "s") { const r = D.staff[ref.i] || ["", "", "", "", ref.section || D.staffSections[0]]; return { name: r[0], title: r[1], note: r[2], img: r[3], roblox: r[5] || "", section: D.staffSections.includes(r[4]) ? r[4] : D.staffSections[0] }; }
    const r = D.prices[ref.i] || ["", "", 1]; return { name: r[0], price: r[1], avail: !!r[2] };
  }
  function setRecord(kind, ref, v) {
    const isNew = ref.i == null;
    if (kind === "r") { const arr = D.uniforms.rules[ref.g], row = [v.title, lines(v.lines), lines(v.imgs)]; isNew ? arr.push(row) : (arr[ref.i] = row); }
    if (kind === "a") { const row = [num(v.rank), v.section, v.name, v.type, v.by, v.img]; isNew ? D.awards.push(row) : (D.awards[ref.i] = row);
      if (D.awards.every(a => typeof a[0] === "number")) D.awards.sort((x, y) => x[0] - y[0]); }
    if (kind === "d") { const row = [v.name, v.type, v.img]; isNew ? D.devices.push(row) : (D.devices[ref.i] = row); }
    if (kind === "b") { const row = [v.name, v.by, v.img]; isNew ? D.badges.push(row) : (D.badges[ref.i] = row); }
    if (kind === "s") { const row = [v.name, v.title, v.note, v.img, v.section, v.roblox]; isNew ? D.staff.push(row) : (D.staff[ref.i] = row); }
    if (kind === "p") { const row = [v.name, num(v.price), v.avail ? 1 : 0]; isNew ? D.prices.push(row) : (D.prices[ref.i] = row); }
  }
  function removeRecord(kind, ref) {
    if (kind === "r") D.uniforms.rules[ref.g].splice(ref.i, 1);
    if (kind === "a") D.awards.splice(ref.i, 1);
    if (kind === "d") D.devices.splice(ref.i, 1);
    if (kind === "b") D.badges.splice(ref.i, 1);
    if (kind === "p") D.prices.splice(ref.i, 1);
    if (kind === "s") D.staff.splice(ref.i, 1);
  }
  function modal(html) {
    const o = document.createElement("div"); o.className = "emodal"; o.innerHTML = `<div class="ebox" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(o); o.addEventListener("mousedown", e => { if (e.target === o) o.remove(); }); return o;
  }
  function openForm(kind, ref) {
    const sc = SCHEMAS[kind], rec = getRecord(kind, ref), isNew = ref.i == null;
    const f = sc.fields.map(([k, lab, type]) => {
      if (type === "area") return `<label>${lab}<textarea name="${k}" rows="6">${esc(rec[k])}</textarea></label>${k === "imgs" ? '<div class="upl"><button type="button" class="ebtn sm" data-up="imgs">Upload image</button><span class="uhint">Adds the uploaded image as a new line</span></div><div class="uprev" data-prev="imgs"></div>' : ""}`;
      if (type === "select") return `<label>${lab}<select name="${k}">${D.staffSections.map(s => `<option${s === rec[k] ? " selected" : ""}>${esc(s)}</option>`).join("")}</select></label>`;
      if (type === "check") return `<label class="chk"><input type="checkbox" name="${k}"${rec[k] ? " checked" : ""}> ${lab}</label>`;
      if (k === "img") return `<div class="fld"><label for="f_${k}">${lab}</label><div class="upl"><input id="f_${k}" name="${k}" type="text" value="${esc(rec[k])}" placeholder="Paste a link, or upload"><button type="button" class="ebtn sm" data-up="img">Upload</button><button type="button" class="ebtn sm" data-clr="img">Clear</button></div><div class="uprev" data-prev="img"></div></div>`;
      return `<label>${lab}<input name="${k}" type="text" value="${esc(rec[k])}"></label>`;
    }).join("");
    const o = modal(`<h3>${isNew ? "Add" : "Edit"} ${sc.label.toLowerCase()}</h3><form>${f}<div class="eact"><button type="submit" class="ebtn pri">Save</button><button type="button" class="ebtn" data-x="cancel">Cancel</button>${isNew ? "" : '<button type="button" class="ebtn danger" data-x="del">Delete</button>'}</div></form>`);
    const form = o.querySelector("form"); form.querySelector("input,textarea").focus();
    const preview = key => {
      const box = form.querySelector(`[data-prev="${key}"]`); if (!box) return;
      const urls = key === "imgs" ? lines(form.elements.imgs.value) : (form.elements.img.value.trim() ? [form.elements.img.value.trim()] : []);
      box.innerHTML = urls.map(u => `<img src="${esc(u)}" alt="" onerror="this.style.display='none'">`).join("");
    };
    ["img", "imgs"].forEach(key => { const el = form.elements[key]; if (el) { preview(key); el.addEventListener("input", () => preview(key)); } });
    form.querySelectorAll("[data-up]").forEach(btn => btn.onclick = () => {
      const key = btn.dataset.up, pick = document.createElement("input"); pick.type = "file"; pick.accept = "image/*"; pick.multiple = key === "imgs";
      pick.onchange = async () => {
        for (const file of pick.files) {
          try {
            const data = await readImage(file, key === "imgs" ? 1000 : 320), el = form.elements[key];
            el.value = key === "imgs" ? (el.value.trim() ? el.value.replace(/\s+$/, "") + "\n" : "") + data : data;
          } catch (err) { alert("That file could not be read as an image."); }
        }
        preview(key);
      };
      pick.click();
    });
    form.querySelectorAll("[data-clr]").forEach(btn => btn.onclick = () => { form.elements[btn.dataset.clr].value = ""; preview(btn.dataset.clr); });
    form.addEventListener("submit", e => {
      e.preventDefault(); const v = {};
      sc.fields.forEach(([k, , type]) => { const el = form.elements[k]; v[k] = type === "check" ? el.checked : el.value.trim(); if (type !== "area" && type !== "check") v[k] = el.value.trim(); else if (type === "area") v[k] = el.value; });
      if (!(v.title || v.name)) { alert("A title or name is required."); return; }
      setRecord(kind, ref, v); persist(); o.remove(); NEX.rerender();
    });
    o.querySelector('[data-x="cancel"]').onclick = () => o.remove();
    const del = o.querySelector('[data-x="del"]');
    if (del) del.onclick = () => { if (confirm("Delete this entry?")) { removeRecord(kind, ref); persist(); o.remove(); NEX.rerender(); } };
  }
  function parse(key) { const p = key.split("|"); const kind = p[0]; if (kind === "r") return [kind, { g: decodeURIComponent(p[1]), i: +p[2] }]; return [kind, { i: +p[1] }]; }
  async function unlock() {
    const o = modal(`<h3>Enter edit code</h3><form><label>Access code<input name="c" type="password" autocomplete="off"></label><div class="aerr" id="eerr"></div><div class="eact"><button class="ebtn pri" type="submit">Unlock</button><button type="button" class="ebtn" data-x="cancel">Cancel</button></div></form>`);
    const form = o.querySelector("form"); form.c.focus(); o.querySelector('[data-x="cancel"]').onclick = () => o.remove();
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (await sha("nex-edit:" + form.c.value.trim()) === HASH) { on = true; sessionStorage.setItem(FLAG, "1"); o.remove(); NEX.rerender(); }
      else { o.querySelector("#eerr").textContent = "Incorrect code."; form.c.select(); }
    });
  }
  function download() {
    const blob = new Blob([JSON.stringify({ rules: D.uniforms.rules, awards: D.awards, devices: D.devices, badges: D.badges, prices: D.prices, staff: D.staff, staffSections: D.staffSections }, null, 1)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "naval-exchange-edits.json"; a.click();
  }
  function moveSection(a, target, after) {
    const s = D.staffSections; if (a === target || target < 0 || target >= s.length) return;
    let pos = after ? target + 1 : target;
    const [x] = s.splice(a, 1); if (a < pos) pos--;
    s.splice(pos, 0, x); persist(); NEX.rerender();
  }
  const IDB = { open: () => new Promise((res, rej) => { const r = indexedDB.open("nex_site", 1); r.onupgradeneeded = () => r.result.createObjectStore("h"); r.onsuccess = () => res(r.result); r.onerror = rej; }),
    async get(k) { const db = await this.open(); return new Promise(res => { const q = db.transaction("h").objectStore("h").get(k); q.onsuccess = () => res(q.result); q.onerror = () => res(null); }); },
    async set(k, v) { const db = await this.open(); return new Promise(res => { const t = db.transaction("h", "readwrite"); t.objectStore("h").put(v, k); t.oncomplete = () => res(); t.onerror = () => res(); }); } };
  async function saveToFile() {
    try {
      const files = NEX.bakeFiles(D);
      if (window.showDirectoryPicker) {
        let dir = null;
        try { dir = await IDB.get("dir"); } catch (e) {}
        if (dir) { let perm = await dir.queryPermission({ mode: "readwrite" }); if (perm !== "granted") perm = await dir.requestPermission({ mode: "readwrite" }); if (perm !== "granted") dir = null; }
        if (!dir) {
          alert("Choose the site's main folder (the one that contains index.html and the data folder). Your edits will be written into its data files.");
          dir = await showDirectoryPicker({ mode: "readwrite" });
          try { await dir.getFileHandle("index.html"); } catch (e) { alert("That folder doesn't contain index.html. Choose the site's main folder."); return; }
          try { await IDB.set("dir", dir); } catch (e) {}
        }
        const data = await dir.getDirectoryHandle("data", { create: true });
        for (const [name, text] of Object.entries(files)) { const fh = await data.getFileHandle(name, { create: true }), w = await fh.createWritable(); await w.write(text); await w.close(); }
        localStorage.removeItem(STORE); NEX.rerender(); alert("Saved. Your edits are now in the data files in " + dir.name + "/data.");
      } else {
        alert("Your browser can't write to your folders. The updated data files will download next. Copy them into the site's data folder, replacing the old ones.");
        for (const [name, text] of Object.entries(files)) {
          const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "text/javascript" })); a.download = name; a.click();
          await new Promise(r => setTimeout(r, 400));
        }
        localStorage.removeItem(STORE); NEX.rerender();
      }
    } catch (e) { if (e && e.name !== "AbortError") alert("Could not save: " + (e.message || e)); }
  }
  let dragCard = null;
  const secOf = s => (D.staffSections.includes(s[4]) ? s[4] : D.staffSections[0]);
  function moveCard(from, targetIdx, after, sectionName) {
    const arr = D.staff, [row] = arr.splice(from, 1);
    if (targetIdx == null) {
      row[4] = sectionName; let last = -1;
      arr.forEach((s, i) => { if (secOf(s) === sectionName) last = i; });
      arr.splice(last + 1, 0, row);
    } else {
      const t = from < targetIdx ? targetIdx - 1 : targetIdx, trow = arr[t];
      row[4] = secOf(trow); arr.splice(after ? t + 1 : t, 0, row);
    }
    persist(); NEX.rerender();
  }
  NEX.afterRender = function (main) {
    const nav = document.getElementById("nav");
    let tgl = nav.querySelector(".edit-toggle");
    if (!tgl) { tgl = document.createElement("button"); tgl.className = "edit-toggle"; tgl.type = "button"; nav.appendChild(tgl);
      tgl.onclick = () => { if (on) { on = false; sessionStorage.removeItem(FLAG); NEX.rerender(); } else unlock(); }; }
    tgl.textContent = on ? "Exit edit mode" : "Edit"; tgl.classList.toggle("active", on);
    document.body.classList.toggle("editing", on);
    if (!on) return;
    main.querySelectorAll("[data-edit]").forEach(el => { const b = document.createElement("button"); b.type = "button"; b.className = "ebtn sm pen"; b.textContent = "Edit"; b.dataset.ek = el.dataset.edit; el.appendChild(b); el.classList.add("editable"); });
    main.querySelectorAll("details.grp[data-g]").forEach(d => { const b = document.createElement("button"); b.type = "button"; b.className = "ebtn sm add"; b.textContent = "+ Add rule card"; b.dataset.eg = d.dataset.g; d.querySelector(".gb").appendChild(b); });
    if (NEX.currentView === "home") {
      main.querySelectorAll(".sec-label[data-sec]").forEach(l => {
        const si = l.dataset.sec, span = document.createElement("span"); span.className = "secact";
        span.innerHTML = `<button type="button" class="ebtn sm" data-esm="${si}">+ Staff member</button><button type="button" class="ebtn sm" data-esren="${si}">Rename</button><button type="button" class="ebtn sm danger" data-esdel="${si}">Delete section</button>`;
        l.insertBefore(span, null);
        span.insertAdjacentHTML("afterbegin", `<button type="button" class="ebtn sm" data-esup="${si}" title="Move up">&uarr;</button><button type="button" class="ebtn sm" data-esdn="${si}" title="Move down">&darr;</button>`);
        const handle = document.createElement("span"); handle.className = "dh"; handle.title = "Drag to reorder"; handle.innerHTML = "&#8942;&#8942;"; l.insertBefore(handle, l.firstChild);
      });
      [...main.querySelectorAll(".sec-label[data-sec]")].forEach(l => {
        const wrap = document.createElement("div"); wrap.className = "sec-wrap"; l.parentNode.insertBefore(wrap, l);
        const nodes = []; for (let n = l; n && (n === l || !n.classList.contains("sec-label")); n = n.nextElementSibling) nodes.push(n);
        nodes.forEach(x => wrap.appendChild(x));
        const si = +l.dataset.sec, handle = l.querySelector(".dh");
        handle.addEventListener("mousedown", () => { wrap.draggable = true; });
        handle.addEventListener("mouseup", () => { wrap.draggable = false; });
        wrap.addEventListener("dragstart", e => { if (e.target !== wrap) return; e.dataTransfer.setData("text/plain", String(si)); e.dataTransfer.effectAllowed = "move"; wrap.classList.add("dragging"); });
        wrap.addEventListener("dragend", () => { wrap.draggable = false; main.querySelectorAll(".sec-wrap").forEach(w => w.classList.remove("dragging", "drop-before", "drop-after")); });
        wrap.addEventListener("dragover", e => {
          if (dragCard != null) { e.preventDefault(); e.dataTransfer.dropEffect = "move"; wrap.classList.add("drop-card"); return; }
          if (!main.querySelector(".sec-wrap.dragging") || wrap.classList.contains("dragging")) return;
          e.preventDefault(); e.dataTransfer.dropEffect = "move";
          const r = wrap.getBoundingClientRect(), after = e.clientY > r.top + Math.min(r.height / 2, 120);
          wrap.classList.toggle("drop-after", after); wrap.classList.toggle("drop-before", !after);
        });
        wrap.addEventListener("dragleave", e => { if (!wrap.contains(e.relatedTarget)) wrap.classList.remove("drop-before", "drop-after", "drop-card"); });
        wrap.addEventListener("drop", e => {
          if (dragCard != null) { e.preventDefault(); const f = dragCard; dragCard = null; moveCard(f, null, false, D.staffSections[si]); return; }
          e.preventDefault(); const from = parseInt(e.dataTransfer.getData("text/plain"), 10), after = wrap.classList.contains("drop-after");
          if (!isNaN(from)) moveSection(from, si, after);
        });
      });
      main.querySelectorAll(".tile.staff[data-edit]").forEach(card => {
        const idx = +card.dataset.edit.split("|")[1];
        card.draggable = true; card.querySelectorAll("img").forEach(i => { i.draggable = false; });
        card.addEventListener("dragstart", e => {
          if (e.target !== card) return; e.stopPropagation();
          dragCard = idx; e.dataTransfer.setData("text/plain", "card:" + idx); e.dataTransfer.effectAllowed = "move"; card.classList.add("dragging-card");
        });
        card.addEventListener("dragend", () => { dragCard = null; main.querySelectorAll(".dragging-card,.card-before,.card-after,.drop-card").forEach(x => x.classList.remove("dragging-card", "card-before", "card-after", "drop-card")); });
        card.addEventListener("dragover", e => {
          if (dragCard == null || dragCard === idx) return;
          e.preventDefault(); e.stopPropagation(); e.dataTransfer.dropEffect = "move";
          const r = card.getBoundingClientRect(), after = e.clientX > r.left + r.width / 2;
          card.classList.toggle("card-after", after); card.classList.toggle("card-before", !after);
        });
        card.addEventListener("dragleave", () => card.classList.remove("card-before", "card-after"));
        card.addEventListener("drop", e => {
          if (dragCard == null) return;
          e.preventDefault(); e.stopPropagation();
          const f = dragCard, after = card.classList.contains("card-after"); dragCard = null;
          if (f !== idx) moveCard(f, idx, after);
        });
      });
    }
    const map = { home: "s", aw: "a", dev: "d", bd: "b", pr: "p" }, v = NEX.currentView;
    const bar = document.createElement("div"); bar.className = "ebar";
    bar.innerHTML = `<span><b>Edit mode</b> &middot; ${localStorage.getItem(STORE) ? "unsaved edits are held in this browser" : "no unsaved edits"}</span><span class="eacts"><button type="button" class="ebtn sm pri" data-esave="1">Save changes to site files</button>${v === "home" ? `<button type="button" class="ebtn sm" data-esnew="1">+ New section</button><button type="button" class="ebtn sm" data-eadd="s">+ Staff member</button>` : map[v] ? `<button type="button" class="ebtn sm" data-eadd="${map[v]}">+ Add item</button>` : ""}<button type="button" class="ebtn sm" data-eexp="1">Export changes</button><button type="button" class="ebtn sm danger" data-ereset="1">Reset all edits</button></span>`;
    main.insertBefore(bar, main.firstChild);
  };
  document.addEventListener("click", e => {
    const t = e.target.closest("button"); if (!t) return;
    if (t.dataset.ek) { e.preventDefault(); e.stopPropagation(); const [k, r] = parse(t.dataset.ek); openForm(k, r); }
    else if (t.dataset.eg) { e.preventDefault(); e.stopPropagation(); openForm("r", { g: decodeURIComponent(t.dataset.eg), i: null }); }
    else if (t.dataset.eadd) openForm(t.dataset.eadd, { i: null });
    else if (t.dataset.esave) saveToFile();
    else if (t.dataset.esnew) { const n = (prompt("Name of the new section:") || "").trim(); if (n) { if (D.staffSections.includes(n)) alert("A section with that name already exists."); else { D.staffSections.push(n); persist(); NEX.rerender(); } } }
    else if (t.dataset.esm != null && t.dataset.esm !== "") openForm("s", { i: null, section: D.staffSections[+t.dataset.esm] });
    else if (t.dataset.esup) moveSection(+t.dataset.esup, +t.dataset.esup - 1, false);
    else if (t.dataset.esdn) moveSection(+t.dataset.esdn, +t.dataset.esdn + 1, true);
    else if (t.dataset.esren) { const si = +t.dataset.esren, old = D.staffSections[si], n = (prompt("Rename section:", old) || "").trim(); if (n && n !== old) { if (D.staffSections.includes(n)) alert("A section with that name already exists."); else { D.staffSections[si] = n; D.staff.forEach(s => { if (s[4] === old) s[4] = n; }); persist(); NEX.rerender(); } } }
    else if (t.dataset.esdel) { const si = +t.dataset.esdel, name = D.staffSections[si], count = D.staff.filter(s => s[4] === name).length; if (confirm(`Delete the section "${name}"${count ? ` and its ${count} staff member${count > 1 ? "s" : ""}` : ""}?`)) { D.staffSections.splice(si, 1); D.staff = D.staff.filter(s => s[4] !== name); persist(); NEX.rerender(); } }
    else if (t.dataset.eexp) download();
    else if (t.dataset.ereset && confirm("Discard every edit and restore the original content?")) { localStorage.removeItem(STORE); location.reload(); }
  }, true);
})();
