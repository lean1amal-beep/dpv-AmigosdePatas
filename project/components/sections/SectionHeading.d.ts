export interface SectionHeadingProps {
  /** Italic serif line above the headline. Optional. */
  kicker?: string;
  /** Headline, set in the marker display face. */
  title: string;
  /** Supporting paragraph in Quicksand. */
  lead?: string;
  align?: 'center' | 'left';
  tone?: 'light' | 'onDark';
  size?: 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
}

export function SectionHeading(props: SectionHeadingProps): JSX.Element;
