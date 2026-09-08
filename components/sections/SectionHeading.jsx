export function SectionHeading({
  kicker,
  title,
  lead,
  align = "center",
  size = "md",
  tone = "light",
  style,
  ...rest
}) {
  const onDark = tone === "onDark";
  const titleSize = size === "sm" ? "var(--text-2xl)" : "var(--text-4xl)";
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-3)",
        justifyItems: align === "left" ? "start" : "center",
        textAlign: align,
        ...style,
      }}
      {...rest}
    >
      {kicker ? (
        <span
          style={{
            font: "var(--type-label)",
            letterSpacing: "var(--tracking-label)",
            textTransform: "uppercase",
            color: onDark ? "var(--sky-300)" : "var(--blue-600)",
          }}
        >
          {kicker}
        </span>
      ) : null}
      <h2
        style={{
          margin: 0,
          fontFamily: "var(--font-heading)",
          fontWeight: 800,
          fontSize: titleSize,
          lineHeight: 1.1,
          letterSpacing: "-0.015em",
          color: onDark ? "var(--white)" : "var(--text-title)",
        }}
      >
        {title}
      </h2>
      {lead ? (
        <p
          style={{
            margin: 0,
            font: "var(--type-body)",
            color: onDark ? "var(--sky-200)" : "var(--text-body)",
            maxWidth: "52ch",
          }}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}
