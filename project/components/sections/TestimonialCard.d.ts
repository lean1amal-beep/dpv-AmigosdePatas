export interface TestimonialCardProps {
  /** The client's words, verbatim. */
  quote: string;
  /** Client name, or "Cliente Amigos de Patas" until names are confirmed. */
  author: string;
  /** Secondary line: pet name, years as a client, neighbourhood. */
  meta?: string;
  avatarSrc?: string;
  /** Brand's own reply line under the quote. */
  note?: string;
  style?: React.CSSProperties;
}

export function TestimonialCard(props: TestimonialCardProps): JSX.Element;
