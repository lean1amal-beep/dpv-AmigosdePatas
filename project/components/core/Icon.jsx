import React from 'react';

const LUCIDE_BASE = 'https://unpkg.com/lucide-static@0.469.0/icons/';
const iconCache = new Map();

/** Monochrome icon: the Lucide static SVG is fetched once per name and inlined as
 *  real `<svg>` markup, so it inherits `currentColor` and survives image export. */
export function Icon({ name = 'paw-print', size = 20, style, ...rest }) {
  const [markup, setMarkup] = React.useState(() => iconCache.get(name) || null);
  React.useEffect(() => {
    if (iconCache.has(name)) { setMarkup(iconCache.get(name)); return; }
    let alive = true;
    fetch(LUCIDE_BASE + name + '.svg')
      .then(r => (r.ok ? r.text() : ''))
      .then(t => { iconCache.set(name, t); if (alive) setMarkup(t); })
      .catch(() => {});
    return () => { alive = false; };
  }, [name]);
  const sized = markup
    ? markup.replace('width="24"', `width="${size}"`).replace('height="24"', `height="${size}"`)
    : null;
  return (
    <span
      aria-hidden="true"
      data-icon={name}
      style={{ display: 'inline-block', flex: 'none', width: size, height: size, lineHeight: 0, ...style }}
      dangerouslySetInnerHTML={sized ? { __html: sized } : undefined}
      {...rest}
    />
  );
}
