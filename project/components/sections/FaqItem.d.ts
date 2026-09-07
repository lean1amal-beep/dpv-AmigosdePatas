export interface FaqItemProps {
  /** Question, in the site's uppercase style. */
  question: string;
  answer: string;
  defaultOpen?: boolean;
  style?: React.CSSProperties;
}

export function FaqItem(props: FaqItemProps): JSX.Element;
