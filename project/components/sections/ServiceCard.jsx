import React from 'react';
import { Icon } from '../core/Icon.jsx';
import { PhotoFrame } from '../brand/PhotoFrame.jsx';

/** One grooming service: icon or photo, marker-face title, one line of copy. */
export function ServiceCard({ title, description, icon, photoLabel, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return (
    <article
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'grid', gap: 'var(--space-4)', background: 'var(--surface-card)',
        border: 'var(--border-width) solid var(--border-sky)', borderRadius: 'var(--radius-card)',
        padding: 'var(--card-pad)', boxShadow: hover ? 'var(--shadow-md)' : 'var(--shadow-sm)',
        transform: hover ? 'var(--lift-hover)' : undefined,
        transition: 'box-shadow var(--dur-base) var(--ease-standard), transform var(--dur-base) var(--ease-out)',
        ...style,
      }}
      {...rest}
    >
      {photoLabel
        ? <PhotoFrame ratio="4 / 3" label={photoLabel} style={{ boxShadow: 'none' }} />
        : icon ? (
          <span style={{ width: 52, height: 52, borderRadius: 'var(--radius-circle)', background: 'var(--sky-100)', color: 'var(--blue-600)', display: 'grid', placeItems: 'center' }}>
            <Icon name={icon} size={26} />
          </span>
        ) : null}
      <h3 style={{ margin: 0, font: 'var(--type-display-small)', color: 'var(--text-title)' }}>{title}</h3>
      <p style={{ margin: 0, font: 'var(--type-body-sm)', color: 'var(--text-body)' }}>{description}</p>
    </article>
  );
}
