import { Card } from "../core/Card.jsx";
import { Icon } from "../core/Icon.jsx";

export function TestimonialCard({ quote, note, author, style, ...rest }) {
  return (
    <Card hoverable pad="var(--card-pad-lg)" style={style} {...rest}>
      <div style={{ display: "grid", gap: "var(--space-4)" }}>
        <Icon name="quote" size={28} style={{ color: "var(--sky-300)" }} />
        <p
          style={{
            margin: 0,
            font: "var(--type-quote)",
            fontSize: "var(--text-lg)",
            color: "var(--navy-800)",
          }}
        >
          {quote}
        </p>
        {note ? (
          <p style={{ margin: 0, font: "var(--type-body-sm)", color: "var(--text-muted)" }}>
            {note}
          </p>
        ) : null}
        <span
          style={{
            font: "var(--type-label)",
            letterSpacing: "var(--tracking-label)",
            textTransform: "uppercase",
            color: "var(--blue-600)",
          }}
        >
          {author}
        </span>
      </div>
    </Card>
  );
}
