/* Shared page interactions: theme toggle + footer year */
(function () {
  var root = document.documentElement;

  // Apply saved theme (default is light, set on <html data-theme="light">)
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  } catch (e) { /* localStorage may be unavailable */ }

  function glyph(theme) { return theme === 'dark' ? '☀' : '☾'; }

  var toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.textContent = glyph(root.dataset.theme);
    toggle.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      toggle.textContent = glyph(next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // Footer year stamp
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
