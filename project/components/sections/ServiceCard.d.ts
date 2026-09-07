export interface ServiceCardProps {
  /** Service name, e.g. "Tosa na tesoura". */
  title: string;
  description: string;
  /** Optional Lucide slug; when omitted the card is text-only. */
  icon?: string;
  /** When set, a 4:3 photo slot replaces the icon and states the shot needed. */
  photoLabel?: string;
  style?: React.CSSProperties;
}

export function ServiceCard(props: ServiceCardProps): JSX.Element;
