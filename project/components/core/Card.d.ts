export interface CardProps {
  children?: React.ReactNode;
  tone?: 'white' | 'tint' | 'navy' | 'outline';
  /** Adds hover lift + deeper shadow. Use for clickable cards only. */
  hoverable?: boolean;
  /** CSS padding value; defaults to `var(--card-pad)`. Pass `0` for media cards. */
  pad?: string | number;
  style?: React.CSSProperties;
}

export function Card(props: CardProps): JSX.Element;
