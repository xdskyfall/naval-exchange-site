/* Runs in <head> to avoid a flash of the wrong theme */
(function () {
  try {
    var t = localStorage.getItem("nex_theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.dataset.theme = t;
  } catch (e) {}
})();
