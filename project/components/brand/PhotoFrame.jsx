import React from 'react';
import { Icon } from '../core/Icon.jsx';

/** Rounded photo frame with an optional bottom scrim + caption. Renders an
 *  honest, labelled empty slot until a real photograph is supplied. */
export function PhotoFrame({ src, alt = '', label = 'Foto', caption, ratio = '4 / 3', radius = 'var(--radius-media)', tone = 'light', style, ...rest }) {
  const slotInk = tone === 'onDark' ? 'var(--sky-200)' : 'var(--ink-400)';
  return (
    <figure style={{ margin: 0, position: 'relative', aspectRatio: ratio, borderRadius: radius, overflow: 'hidden', background: 'var(--sky-100)', border: 'var(--border-width) solid var(--border-sky)', boxShadow: 'var(--shadow-sm)', ...style }} {...rest}>
      {src
        ? <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        : (
          <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', gap: 'var(--space-2)', color: slotInk, textAlign: 'center', padding: 'var(--space-5)' }}>
            <div style={{ display: 'grid', justifyItems: 'center', gap: 'var(--space-2)' }}>
              <Icon name="camera" size={26} />
              <span style={{ font: 'var(--type-body-sm)', fontSize: 'var(--text-xs)', maxWidth: 220 }}>{label}</span>
            </div>
          </div>
        )}
      {caption ? (
        <figcaption style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', padding: 'var(--space-5)', background: 'var(--scrim-photo)', color: 'var(--white)', font: 'var(--type-subheading)' }}>
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
