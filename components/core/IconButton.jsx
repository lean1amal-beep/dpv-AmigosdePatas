"use client";

import React from "react";
import { Icon } from "./Icon.jsx";

const iconBtnBase = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "var(--radius-circle)",
  border: "var(--border-width) solid transparent",
  cursor: "pointer",
  transition: "var(--transition-control)",
};
const iconBtnSizes = { sm: 32, md: 40, lg: 48 };
const iconBtnVariants = {
  solid: { background: "var(--blue-600)", color: "var(--white)" },
  soft: { background: "var(--sky-100)", color: "var(--navy-800)" },
  outline: { background: "transparent", color: "var(--navy-800)", borderColor: "var(--border-sky)" },
  onDark: { background: "rgba(255,255,255,.14)", color: "var(--white)" },
};
const iconBtnHover = {
  solid: { background: "var(--blue-700)" },
  soft: { background: "var(--sky-200)" },
  outline: { background: "var(--sky-100)", borderColor: "var(--sky-400)" },
  onDark: { background: "rgba(255,255,255,.26)" },
};

/** Circular icon-only control: social links, arrows, close buttons. */
export function IconButton({ icon = "paw-print", label, variant = "soft", size = "md", href, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const Tag = href ? "a" : "button";
  const px = iconBtnSizes[size];
  return (
    <Tag
      href={href}
      aria-label={label}
      title={label}
      style={{ ...iconBtnBase, width: px, height: px, ...iconBtnVariants[variant], ...(hover ? iconBtnHover[variant] : null), ...style }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...rest}
    >
      <Icon name={icon} size={size === "sm" ? 16 : size === "lg" ? 24 : 20} />
    </Tag>
  );
}
