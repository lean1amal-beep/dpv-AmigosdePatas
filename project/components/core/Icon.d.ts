export interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Lucide icon slug, e.g. "paw-print", "scissors", "droplets", "truck". */
  name?: string;
  /** Square size in px. 16 inline, 20 in buttons, 28+ for feature icons. */
  size?: number;
  style?: React.CSSProperties;
}

/** Brand icon glyph. Lucide static set, masked so it takes `currentColor`. */
export function Icon(props: IconProps): JSX.Element;
