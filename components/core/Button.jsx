"use client";

import React from "react";
import { Icon } from "./Icon.jsx";

const btnBase = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "var(--space-2)",
  fontFamily: "var(--font-sans)",
  fontWeight: "var(--weight-bold)",
  textTransform: "uppercase",
  letterSpacing: "var(--tracking-wide)",
  textDecoration: "none",
  cursor: "pointer",
  border: "var(--border-width) solid transparent",
  borderRadius: "var(--radius-control)",
  transition: "var(--transition-control)",
  whiteSpace: "nowrap",
};

const btnSizes = {
  sm: { fontSize: "var(--text-xs)", padding: "9px 18px" },
  md: { fontSize: "var(--text-sm)", padding: "13px 26px" },
  lg: { fontSize: "var(--text-base)", padding: "17px 34px" },
};

const btnVariants = {
  cta: { background: "var(--btn-cta-bg)", color: "var(--btn-cta-fg)", boxShadow: "var(--shadow-cta)" },
  primary: { background: "var(--btn-primary-bg)", color: "var(--btn-primary-fg)", boxShadow: "var(--shadow-sm)" },
  outline: { background: "transparent", color: "var(--navy-800)", borderColor: "var(--navy-800)" },
  ghost: { background: "transparent", color: "var(--btn-ghost-fg)" },
  onDark: { background: "var(--white)", color: "var(--navy-800)" },
  whatsapp: { background: "var(--whatsapp)", color: "#04351A", boxShadow: "var(--shadow-sm)" },
};

const btnHover = {
  cta: { background: "var(--btn-cta-bg-hover)" },
  primary: { background: "var(--btn-primary-bg-hover)" },
  outline: { background: "var(--navy-800)", color: "var(--white)" },
  ghost: { background: "var(--sky-100)" },
  onDark: { background: "var(--sky-100)" },
  whatsapp: { background: "#1FBE5B" },
};

/** Primary call-to-action control. `cta` is the warm amber button reserved for
 *  "Pedir orçamento"; `primary` is the everyday blue action. */
export const Button = React.forwardRef(function Button(
  { children, variant = "primary", size = "md", href, icon, iconRight, fullWidth = false, disabled = false, style, ...rest },
  ref
) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const Tag = href ? "a" : "button";
  const composed = {
    ...btnBase,
    ...btnSizes[size],
    ...btnVariants[variant],
    ...(hover && !disabled ? btnHover[variant] : null),
    width: fullWidth ? "100%" : undefined,
    transform: disabled ? undefined : press ? "var(--press-scale)" : hover ? "var(--lift-hover)" : undefined,
    opacity: disabled ? 0.45 : 1,
    pointerEvents: disabled ? "none" : undefined,
    ...style,
  };
  return (
    <Tag
      ref={ref}
      href={href}
      disabled={href ? undefined : disabled}
      style={composed}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        setPress(false);
      }}
      onMouseDown={() => setPress(true)}
      onMouseUp={() => setPress(false)}
      {...rest}
    >
      {icon ? <Icon name={icon} size={size === "lg" ? 22 : 18} /> : null}
      {children}
      {iconRight ? <Icon name={iconRight} size={size === "lg" ? 22 : 18} /> : null}
    </Tag>
  );
});
