import { Icon } from "../core/Icon.jsx";

const PAW_LAYOUT = [
  { top: "8%", left: "6%", size: 34, rot: -18, o: 0.16 },
  { top: "26%", left: "22%", size: 22, rot: 12, o: 0.12 },
  { top: "62%", left: "10%", size: 28, rot: 24, o: 0.14 },
  { top: "80%", left: "30%", size: 18, rot: -10, o: 0.1 },
  { top: "14%", left: "68%", size: 26, rot: 16, o: 0.13 },
  { top: "44%", left: "84%", size: 36, rot: -22, o: 0.15 },
  { top: "72%", left: "66%", size: 22, rot: 8, o: 0.11 },
  { top: "90%", left: "88%", size: 30, rot: -14, o: 0.12 },
];

/** Decorative scattered paw prints, the logo's background texture. Absolutely
 *  positioned and non-interactive — drop it inside a `position:relative` section. */
export function PawField({ tone = "ink", density = 8, opacity = 1, style, className, ...rest }) {
  const color = tone === "light" ? "var(--paw-ink-on-dark)" : tone === "blue" ? "var(--blue-600)" : "var(--paw-ink)";
  return (
    <div
      aria-hidden="true"
      data-paw-field
      className={className}
      style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", color, ...style }}
      {...rest}
    >
      {PAW_LAYOUT.slice(0, density).map((p, i) => (
        <span
          key={i}
          data-paw
          style={{ position: "absolute", top: p.top, left: p.left, opacity: p.o * opacity, transform: `rotate(${p.rot}deg)`, willChange: "transform" }}
        >
          <Icon name="paw-print" size={p.size} />
        </span>
      ))}
    </div>
  );
}
