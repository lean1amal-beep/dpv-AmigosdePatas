import React from 'react';

const areaLabel = {
  font: 'var(--type-label)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase',
  color: 'var(--navy-800)',
};

/** Multi-line field for "conte o que você precisa para o seu pet". */
export function Textarea({ label, hint, rows = 4, id, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || 'ta-field';
  return (
    <div style={{ display: 'grid', gap: 'var(--space-2)' }}>
      {label ? <label htmlFor={fid} style={areaLabel}>{label}</label> : null}
      <textarea
        id={fid} rows={rows}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{
          boxSizing: 'border-box', width: '100%', resize: 'vertical',
          fontFamily: 'var(--font-sans)', fontWeight: 'var(--weight-medium)', fontSize: 'var(--text-base)',
          lineHeight: 'var(--leading-normal)', color: 'var(--text-body)', background: 'var(--white)',
          border: 'var(--border-width) solid ' + (focus ? 'var(--focus-ring)' : 'var(--border-soft)'),
          borderRadius: 'var(--radius-md)', padding: '14px 18px', outline: 'none',
          boxShadow: focus ? 'var(--ring-focus)' : 'none',
          transition: 'border-color var(--dur-base) var(--ease-standard), box-shadow var(--dur-base) var(--ease-standard)',
          ...style,
        }}
        {...rest}
      />
      {hint ? <span style={{ font: 'var(--type-body-sm)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{hint}</span> : null}
    </div>
  );
}
