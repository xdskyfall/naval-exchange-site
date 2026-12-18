/* Image helpers */
NEX.media = {
  thumb(url) {
    return url ? `<img class="pv" loading="lazy" src="${url}" alt="" onerror="this.style.display='none'">` : "";
  },
  gallery(urls) {
    if (!urls || !urls.length) return "";
    const items = urls.map(u =>
      `<a href="${u}" target="_blank" rel="noopener"><img loading="lazy" src="${u}" alt="Reference diagram" onerror="this.parentNode.outerHTML='<span class=miss>Image available in Notion</span>'"></a>`
    ).join("");
    return `<div class="imgs">${items}</div>`;
  }
};
