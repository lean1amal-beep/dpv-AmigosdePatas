import React from 'react';
import { CircleFrame } from '../brand/CircleFrame.jsx';

/** Client quote card: serif quote, sky border, circular avatar slot. */
export function TestimonialCard({ quote, author, meta, avatarSrc, note, style, ...rest }) {
  return (
    <blockquote
      style={{
        margin: 0, display: 'grid', gap: 'var(--space-4)', background: 'var(--surface-card)',
        border: 'var(--border-width) solid var(--border-sky)', borderRadius: 'var(--radius-card)',
        padding: 'var(--card-pad-lg)', boxShadow: 'var(--shadow-sm)', ...style,
      }}
      {...rest}
    >
      <span aria-hidden="true" style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-4xl)', lineHeight: 0.6, color: 'var(--sky-400)' }}>“</span>
      <p style={{ margin: 0, font: 'var(--type-quote)', color: 'var(--text-title)' }}>{quote}</p>
      {note ? <p style={{ margin: 0, font: 'var(--type-body-sm)', color: 'var(--text-muted)' }}>{note}</p> : null}
      <footer style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        <CircleFrame size={48} ring="sky" src={avatarSrc} label="" style={{ boxShadow: 'none' }} />
        <span style={{ display: 'grid' }}>
          <cite style={{ font: 'var(--type-label)', fontStyle: 'normal', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--navy-800)' }}>{author}</cite>
          {meta ? <span style={{ font: 'var(--type-body-sm)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{meta}</span> : null}
        </span>
      </footer>
    </blockquote>
  );
}
