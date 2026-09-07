import React from 'react';

/** Section header stack: optional serif kicker, marker-face headline, lead paragraph. */
export function SectionHeading({ kicker, title, lead, align = 'center', tone = 'light', size = 'md', style, ...rest }) {
  const titleColor = tone === 'onDark' ? 'var(--white)' : 'var(--text-title)';
  const leadColor = tone === 'onDark' ? 'var(--text-on-dark-soft)' : 'var(--text-body)';
  const kickerColor = tone === 'onDark' ? 'var(--sky-300)' : 'var(--blue-600)';
  const titleSize = { sm: 'var(--text-2xl)', md: 'var(--text-4xl)', lg: 'var(--text-5xl)' }[size];
  return (
    <header
      style={{
        display: 'grid', gap: 'var(--space-4)', textAlign: align,
        justifyItems: align === 'center' ? 'center' : 'start',
        maxWidth: align === 'center' ? 'var(--container-narrow)' : undefined,
        marginInline: align === 'center' ? 'auto' : undefined, ...style,
      }}
      {...rest}
    >
      {kicker ? (
        <p style={{ margin: 0, fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'var(--text-lg)', color: kickerColor }}>{kicker}</p>
      ) : null}
      <h2 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: titleSize, lineHeight: 1.1, letterSpacing: '-0.015em', color: titleColor, textWrap: 'pretty' }}>{title}</h2>
      {lead ? (
        <p style={{ margin: 0, font: 'var(--type-body)', color: leadColor, maxWidth: '58ch' }}>{lead}</p>
      ) : null}
    </header>
  );
}
