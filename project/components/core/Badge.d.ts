export interface BadgeProps {
  children?: React.ReactNode;
  tone?: 'sky' | 'blue' | 'navy' | 'amber' | 'outlineOnDark';
  /** Lucide slug shown before the label. */
  icon?: string;
  style?: React.CSSProperties;
}

export function Badge(props: BadgeProps): JSX.Element;
