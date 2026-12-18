/* Reusable tile builders */
NEX.tile = {
  item({ art, rank, title, tags = [], price, ed }) {
    return `<div class="tile item"${ed ? ` data-edit="${ed}"` : ""}><div class="art">${rank ? `<span class="rank">#${rank}</span>` : ""}${art ? `<img loading="lazy" src="${art}" alt="" onerror="this.style.display='none'">` : ""}</div>
      <div class="body"><h4>${title}</h4>${price ? `<div class="price">${price}</div>` : ""}<div class="tags">${tags.map(t => `<span class="tag ${t.cls || ""}">${t.text}</span>`).join("")}</div></div></div>`;
  },
  link({ id, title, desc, count, unit }) {
    return `<button class="tile link" data-action="openView" data-value="${id}"><h3>${title}</h3><p>${desc}</p><div class="meta"><span><b>${count}</b> ${unit}</span><span class="go">Open &rarr;</span></div></button>`;
  },
  header(title, note) { return `<div class="mod-head"><h2>${title}</h2>${note ? `<p class="note">${note}</p>` : ""}</div>`; }
};
