export interface PawFieldProps {
  /** `ink` on light sections, `light` on navy, `blue` on sky tints. */
  tone?: 'ink' | 'light' | 'blue';
  /** How many of the 8 scattered paws to render. */
  density?: number;
  /** Multiplier on the built-in per-paw opacity (0.10–0.16). */
  opacity?: number;
  style?: React.CSSProperties;
}

export function PawField(props: PawFieldProps): JSX.Element;
