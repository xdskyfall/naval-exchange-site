/* Core namespace, view registry and shared helpers */
window.NEX = window.NEX || { data: {} };
NEX.views = [];
NEX.actions = {};
NEX.registerView = function (view) { NEX.views.push(view); };
NEX.matches = function (text, q) { return !q || text.toLowerCase().includes(q); };
NEX.bind = function (selector, handler) { handler(document.querySelector(selector)); };
