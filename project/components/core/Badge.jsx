import React from 'react';
import { Icon } from './Icon.jsx';

const badgeBase = {
  display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)',
  fontFamily: 'var(--font-sans)', fontWeight: 'var(--weight-bold)', fontSize: 'var(--text-xs)',
  textTransform: 'uppercase', letterSpacing: 'var(--tracking-label)',
  padding: '7px 14px', borderRadius: 'var(--radius-pill)', border: 'var(--border-width) solid transparent',
};
const badgeTones = {
  sky: { background: 'var(--sky-100)', color: 'var(--navy-800)', borderColor: 'var(--sky-200)' },
  blue: { background: 'var(--blue-600)', color: 'var(--white)' },
  navy: { background: 'var(--navy-800)', color: 'var(--white)' },
  amber: { background: 'var(--amber-100)', color: '#7A5410', borderColor: 'var(--amber-400)' },
  outlineOnDark: { background: 'rgba(255,255,255,.12)', color: 'var(--white)', borderColor: 'rgba(255,255,255,.4)' },
};

/** Small uppercase pill for eyebrow labels ("10 anos de confiança"), tags and status. */
export function Badge({ children, tone = 'sky', icon, style, ...rest }) {
  return (
    <span style={{ ...badgeBase, ...badgeTones[tone], ...style }} {...rest}>
      {icon ? <Icon name={icon} size={14} /> : null}
      {children}
    </span>
  );
}
