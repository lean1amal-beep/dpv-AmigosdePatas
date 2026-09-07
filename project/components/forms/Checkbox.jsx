import React from 'react';
import { Icon } from '../core/Icon.jsx';

/** Square-with-rounded-corners checkbox, blue fill when checked. */
export function Checkbox({ label, checked, defaultChecked = false, onChange, disabled = false, style, ...rest }) {
  const [internal, setInternal] = React.useState(defaultChecked);
  const isOn = checked === undefined ? internal : checked;
  const toggle = () => {
    if (disabled) return;
    if (checked === undefined) setInternal(v => !v);
    if (onChange) onChange(!isOn);
  };
  return (
    <label
      onClick={toggle}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 'var(--space-3)', cursor: disabled ? 'default' : 'pointer',
        font: 'var(--type-body-sm)', color: 'var(--text-body)', opacity: disabled ? 0.5 : 1, ...style,
      }}
      {...rest}
    >
      <span style={{
        width: 22, height: 22, flex: 'none', borderRadius: 'var(--radius-xs)',
        background: isOn ? 'var(--blue-600)' : 'var(--white)',
        border: 'var(--border-width) solid ' + (isOn ? 'var(--blue-600)' : 'var(--border-soft)'),
        color: 'var(--white)', display: 'grid', placeItems: 'center',
        transition: 'var(--transition-control)',
      }}>
        {isOn ? <Icon name="check" size={14} /> : null}
      </span>
      {label}
    </label>
  );
}
