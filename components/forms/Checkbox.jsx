"use client";

import React from "react";

export function Checkbox({ label, defaultChecked = false, style, ...rest }) {
  const [checked, setChecked] = React.useState(defaultChecked);
  return (
    <label
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        cursor: "pointer",
        ...style,
      }}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
        style={{
          width: 20,
          height: 20,
          accentColor: "var(--blue-600)",
          cursor: "pointer",
        }}
        {...rest}
      />
      <span style={{ font: "var(--type-body-sm)", color: "var(--text-body)" }}>
        {label}
      </span>
    </label>
  );
}
