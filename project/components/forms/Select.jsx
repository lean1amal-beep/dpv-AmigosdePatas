import React from 'react';
import { Icon } from '../core/Icon.jsx';

/** Service picker for the orçamento form. Native select, brand chrome. */
export function Select({ label, hint, options = [], id, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || 'sel-field';
  return (
    <div style={{ display: 'grid', gap: 'var(--space-2)' }}>
      {label ? (
        <label htmlFor={fid} style={{ font: 'var(--type-label)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--navy-800)' }}>{label}</label>
      ) : null}
      <div style={{ position: 'relative', display: 'grid' }}>
        <select
          id={fid}
          onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{
            boxSizing: 'border-box', width: '100%', appearance: 'none',
            fontFamily: 'var(--font-sans)', fontWeight: 'var(--weight-medium)', fontSize: 'var(--text-base)',
            color: 'var(--text-body)', background: 'var(--white)',
            border: 'var(--border-width) solid ' + (focus ? 'var(--focus-ring)' : 'var(--border-soft)'),
            borderRadius: 'var(--radius-md)', padding: '14px 46px 14px 18px', outline: 'none',
            boxShadow: focus ? 'var(--ring-focus)' : 'none', cursor: 'pointer', ...style,
          }}
          {...rest}
        >
          {options.map(o => {
            const value = typeof o === 'string' ? o : o.value;
            const text = typeof o === 'string' ? o : o.label;
            return <option key={value} value={value}>{text}</option>;
          })}
        </select>
        <Icon name="chevron-down" size={18} style={{ position: 'absolute', right: 16, top: '50%', marginTop: -9, color: 'var(--blue-600)', pointerEvents: 'none' }} />
      </div>
      {hint ? <span style={{ font: 'var(--type-body-sm)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{hint}</span> : null}
    </div>
  );
}
