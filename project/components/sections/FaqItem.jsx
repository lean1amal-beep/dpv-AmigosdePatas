import React from 'react';
import { Icon } from '../core/Icon.jsx';

/** Single expand/collapse FAQ row. */
export function FaqItem({ question, answer, defaultOpen = false, style, ...rest }) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div
      style={{
        background: 'var(--surface-card)', border: 'var(--border-width) solid var(--border-sky)',
        borderRadius: 'var(--radius-md)', padding: '0 var(--space-6)', boxShadow: open ? 'var(--shadow-sm)' : 'none',
        transition: 'box-shadow var(--dur-base) var(--ease-standard)', ...style,
      }}
      {...rest}
    >
      <button
        onClick={() => setOpen(o => !o)} aria-expanded={open}
        style={{
          all: 'unset', boxSizing: 'border-box', width: '100%', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: 'var(--space-4)', padding: 'var(--space-5) 0',
          cursor: 'pointer', font: 'var(--type-label)', fontSize: 'var(--text-sm)',
          letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', color: 'var(--text-title)',
        }}
      >
        <span>{question}</span>
        <Icon name="chevron-down" size={20} style={{ color: 'var(--blue-600)', transform: open ? 'rotate(180deg)' : 'none', transition: 'transform var(--dur-base) var(--ease-standard)' }} />
      </button>
      {open ? (
        <p style={{ margin: 0, padding: '0 0 var(--space-6)', font: 'var(--type-body)', fontSize: 'var(--text-base)', color: 'var(--text-body)', maxWidth: '62ch' }}>{answer}</p>
      ) : null}
    </div>
  );
}
