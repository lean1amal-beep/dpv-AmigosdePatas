export interface ButtonProps {
  children?: React.ReactNode;
  /** `cta` = warm amber, reserved for the orçamento/WhatsApp action. */
  variant?: 'cta' | 'primary' | 'outline' | 'ghost' | 'onDark' | 'whatsapp';
  size?: 'sm' | 'md' | 'lg';
  /** Renders an `<a>` instead of a `<button>`. */
  href?: string;
  /** Lucide slug shown before the label. */
  icon?: string;
  /** Lucide slug shown after the label. */
  iconRight?: string;
  fullWidth?: boolean;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  style?: React.CSSProperties;
}

export function Button(props: ButtonProps): JSX.Element;
