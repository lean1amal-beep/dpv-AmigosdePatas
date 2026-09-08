import Image from "next/image";
import { Icon } from "../core/Icon.jsx";

/** Double-ring circular frame from the logo. Wraps a photo, or shows a labelled
 *  empty slot when no image has been supplied yet. */
export function CircleFrame({ src, alt = "", size = 240, ring = "navy", label, style, ...rest }) {
  const rings = {
    navy: { outer: "var(--navy-800)", inner: "var(--blue-600)" },
    blue: { outer: "var(--blue-600)", inner: "var(--sky-300)" },
    sky: { outer: "var(--sky-300)", inner: "var(--white)" },
  }[ring];
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "var(--radius-circle)",
        flex: "none",
        background: rings.outer,
        padding: Math.max(6, size * 0.035),
        boxShadow: "var(--shadow-md)",
        ...style,
      }}
      {...rest}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "var(--radius-circle)",
          background: rings.inner,
          padding: Math.max(4, size * 0.022),
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "var(--radius-circle)",
            overflow: "hidden",
            background: "var(--sky-100)",
            display: "grid",
            placeItems: "center",
            textAlign: "center",
            position: "relative",
          }}
        >
          {src ? (
            <Image src={src} alt={alt} fill sizes={`${size}px`} style={{ objectFit: "cover" }} />
          ) : (
            <div style={{ color: "var(--ink-400)", display: "grid", justifyItems: "center", gap: "var(--space-2)", padding: "var(--space-4)" }}>
              <Icon name="paw-print" size={Math.max(18, size * 0.13)} />
              <span style={{ font: "var(--type-body-sm)", fontSize: "var(--text-xs)" }}>{label || "Foto"}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
