import Image from "next/image";
import { Icon } from "../core/Icon.jsx";

export function PhotoFrame({
  src,
  alt = "",
  label,
  ratio = "4 / 3",
  radius,
  tone = "light",
  style,
  ...rest
}) {
  const onDark = tone === "onDark";
  return (
    <div
      style={{
        position: "relative",
        aspectRatio: ratio,
        borderRadius: radius ?? "var(--radius-media)",
        overflow: "hidden",
        background: onDark ? "rgba(255,255,255,.08)" : "var(--sky-100)",
        border: `var(--border-width) solid ${onDark ? "rgba(255,255,255,.24)" : "var(--border-sky)"}`,
        boxShadow: "var(--shadow-sm)",
        ...style,
      }}
      {...rest}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          style={{ objectFit: "cover" }}
        />
      ) : (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            textAlign: "center",
            color: onDark ? "rgba(255,255,255,.4)" : "var(--ink-400)",
          }}
        >
          <div style={{ display: "grid", justifyItems: "center", gap: "var(--space-2)", padding: "var(--space-4)" }}>
            <Icon name="image" size={32} />
            {label ? (
              <span style={{ font: "var(--type-body-sm)", fontSize: "var(--text-xs)", maxWidth: "20ch" }}>
                {label}
              </span>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
