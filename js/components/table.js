/* Simple data table builder */
NEX.table = function (headers, rowsHtml) {
  const head = headers.map(h => `<th${h.width ? ` style="width:${h.width}"` : ""}>${h.label}</th>`).join("");
  return `<table><tr>${head}</tr>${rowsHtml}</table>`;
};
