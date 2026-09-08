import React from "react";
import { Icon } from "./Icon.jsx";

const ribbonTones = {
  blue: { background: "var(--blue-600)", color: "var(--white)" },
  navy: { background: "var(--navy-800)", color: "var(--white)" },
  sky: { background: "var(--sky-300)", color: "var(--navy-900)" },
  amber: { background: "var(--amber-500)", color: "var(--navy-900)" },
};

/** Section title on a folded banner, echoing the blue ribbon in the logo. */
export function Ribbon({ children, tone = "blue", icon, style, ...rest }) {
  const t = ribbonTones[tone];
  const notch = "polygon(0 0, 100% 0, calc(100% - 22px) 50%, 100% 100%, 0 100%, 22px 50%)";
  return (
    <div style={{ display: "flex", justifyContent: "center", ...style }} {...rest}>
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-3)",
          padding: "14px 56px",
          clipPath: notch,
          background: t.background,
          color: t.color,
          font: "var(--type-display-small)",
          letterSpacing: "0.01em",
        }}
      >
        {icon ? <Icon name={icon} size={22} /> : null}
        <span>{children}</span>
      </div>
    </div>
  );
}
