"use client";

import React from "react";

const cardTones = {
  white: { background: "var(--surface-card)", border: "var(--border-width) solid var(--border-sky)", color: "var(--text-body)" },
  tint: { background: "var(--surface-tint)", border: "var(--border-width) solid var(--sky-200)", color: "var(--text-body)" },
  navy: { background: "var(--surface-deep)", border: "var(--border-width) solid rgba(255,255,255,.14)", color: "var(--text-on-dark-soft)" },
  outline: { background: "transparent", border: "var(--border-width) solid var(--border-soft)", color: "var(--text-body)" },
};

/** Rounded container with a 2px sky border — the base surface for services,
 *  testimonials and contact blocks. */
export const Card = React.forwardRef(function Card(
  { children, tone = "white", hoverable = false, pad = "var(--card-pad)", style, ...rest },
  ref
) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      ref={ref}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        borderRadius: "var(--radius-card)",
        padding: pad,
        overflow: "hidden",
        boxShadow: hoverable && hover ? "var(--shadow-md)" : "var(--shadow-sm)",
        transform: hoverable && hover ? "var(--lift-hover)" : undefined,
        transition: "box-shadow var(--dur-base) var(--ease-standard), transform var(--dur-base) var(--ease-out)",
        ...cardTones[tone],
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
});
