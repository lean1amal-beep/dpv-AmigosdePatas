"use client";

import React from "react";

export function Select({ label, options = [], style, ...rest }) {
  const [focused, setFocused] = React.useState(false);
  return (
    <label style={{ display: "grid", gap: "var(--space-1)", ...style }}>
      {label ? (
        <span style={{ font: "var(--type-label)", letterSpacing: "var(--tracking-label)", textTransform: "uppercase", color: "var(--navy-800)" }}>
          {label}
        </span>
      ) : null}
      <select
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%",
          padding: "13px var(--space-4)",
          font: "var(--type-body)",
          fontSize: "var(--text-base)",
          color: "var(--text-body)",
          background: "var(--surface-card)",
          border: "var(--border-width) solid " + (focused ? "var(--blue-500)" : "var(--border-sky)"),
          borderRadius: "var(--radius-sm)",
          outline: "none",
          boxShadow: focused ? "var(--ring-focus)" : "none",
          transition: "border-color var(--dur-base) var(--ease-standard), box-shadow var(--dur-base) var(--ease-standard)",
          cursor: "pointer",
        }}
        {...rest}
      >
        <option value="">Selecione...</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </label>
  );
}
