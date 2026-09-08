"use client";

import React from "react";

const controlStyle = {
  width: "100%",
  padding: "13px var(--space-4)",
  font: "var(--type-body)",
  fontSize: "var(--text-base)",
  color: "var(--text-body)",
  background: "var(--surface-card)",
  border: "var(--border-width) solid var(--border-sky)",
  borderRadius: "var(--radius-sm)",
  outline: "none",
  transition: "border-color var(--dur-base) var(--ease-standard), box-shadow var(--dur-base) var(--ease-standard)",
};

export function Input({ label, hint, style, ...rest }) {
  const [focused, setFocused] = React.useState(false);
  return (
    <label style={{ display: "grid", gap: "var(--space-1)", ...style }}>
      {label ? (
        <span style={{ font: "var(--type-label)", letterSpacing: "var(--tracking-label)", textTransform: "uppercase", color: "var(--navy-800)" }}>
          {label}
        </span>
      ) : null}
      <input
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          ...controlStyle,
          borderColor: focused ? "var(--blue-500)" : "var(--border-sky)",
          boxShadow: focused ? "var(--ring-focus)" : "none",
        }}
        {...rest}
      />
      {hint ? (
        <span style={{ font: "var(--type-body-sm)", fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>
          {hint}
        </span>
      ) : null}
    </label>
  );
}
