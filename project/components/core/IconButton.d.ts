export interface IconButtonProps {
  /** Lucide slug. */
  icon?: string;
  /** Accessible label — required, the button has no visible text. */
  label: string;
  variant?: 'solid' | 'soft' | 'outline' | 'onDark';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  style?: React.CSSProperties;
}

export function IconButton(props: IconButtonProps): JSX.Element;
