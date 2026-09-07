// Inlines Lucide SVGs into any [data-lucide] element, so icons are real <svg>
// markup that inherits currentColor (CSS mask images do not survive export).
(() => {
  const BASE = 'https://unpkg.com/lucide-static@0.469.0/icons/';
  const cache = new Map();
  const paint = el => {
    const name = el.getAttribute('data-lucide');
    if (!name || el.dataset.painted) return;
    el.dataset.painted = '1';
    const size = el.getAttribute('data-size') || 24;
    const put = t => { el.innerHTML = t.replace('width="24"', `width="${size}"`).replace('height="24"', `height="${size}"`); };
    if (cache.has(name)) return put(cache.get(name));
    fetch(BASE + name + '.svg').then(r => (r.ok ? r.text() : '')).then(t => { cache.set(name, t); put(t); }).catch(() => {});
  };
  const run = () => document.querySelectorAll('[data-lucide]').forEach(paint);
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', run) : run();
  window.paintLucideIcons = run;
})();
