import Image from "next/image";

/** Brand lockup: the registered circular logo, with the marker-face wordmark and
 *  serif tagline set beside it. */
export function Logo({ size = 56, showText = true, tone = "navy", style, ...rest }) {
  const fg = tone === "onDark" ? "var(--white)" : "var(--navy-800)";
  const sub = tone === "onDark" ? "var(--sky-200)" : "var(--ink-500)";
  return (
    <a href="#top" style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-3)", textDecoration: "none", ...style }} {...rest}>
      <Image
        src="/images/logo-amigos-de-patas.jpg"
        alt="Amigos de Patas — Centro de estética animal"
        width={1080}
        height={1080}
        style={{ width: size, height: size, borderRadius: "var(--radius-circle)", objectFit: "cover", flex: "none" }}
        priority
      />
      {showText ? (
        <span style={{ display: "grid", gap: 2 }}>
          <span style={{ fontFamily: "var(--font-display)", fontSize: size * 0.42, lineHeight: 1, color: fg, whiteSpace: "nowrap" }}>
            Amigos de Patas
          </span>
          <span
            style={{
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontSize: Math.max(11, size * 0.2),
              color: sub,
              letterSpacing: "0.02em",
              whiteSpace: "nowrap",
            }}
          >
            Centro de estética animal
          </span>
        </span>
      ) : null}
    </a>
  );
}
