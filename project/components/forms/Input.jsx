import React from 'react';

const fieldLabel = {
  font: 'var(--type-label)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase',
  color: 'var(--navy-800)',
};
const fieldBox = {
  boxSizing: 'border-box', width: '100%', fontFamily: 'var(--font-sans)', fontWeight: 'var(--weight-medium)',
  fontSize: 'var(--text-base)', color: 'var(--text-body)', background: 'var(--white)',
  border: 'var(--border-width) solid var(--border-soft)', borderRadius: 'var(--radius-md)',
  padding: '14px 18px', outline: 'none',
  transition: 'border-color var(--dur-base) var(--ease-standard), box-shadow var(--dur-base) var(--ease-standard)',
};

/** Single-line text field with uppercase label and optional hint/error. */
export function Input({ label, hint, error, id, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || `in-${label ? label.replace(/\s+/g, '-').toLowerCase() : 'field'}`;
  return (
    <div style={{ display: 'grid', gap: 'var(--space-2)' }}>
      {label ? <label htmlFor={fid} style={fieldLabel}>{label}</label> : null}
      <input
        id={fid}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{
          ...fieldBox,
          borderColor: error ? 'var(--danger)' : focus ? 'var(--focus-ring)' : 'var(--border-soft)',
          boxShadow: focus ? 'var(--ring-focus)' : 'none', ...style,
        }}
        {...rest}
      />
      {error
        ? <span style={{ font: 'var(--type-body-sm)', fontSize: 'var(--text-xs)', color: 'var(--danger)' }}>{error}</span>
        : hint ? <span style={{ font: 'var(--type-body-sm)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{hint}</span> : null}
    </div>
  );
}
