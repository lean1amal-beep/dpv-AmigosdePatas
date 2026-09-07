export interface RibbonProps {
  children?: React.ReactNode;
  tone?: 'blue' | 'navy' | 'sky' | 'amber';
  /** Lucide slug rendered inside the ribbon, before the text. */
  icon?: string;
  style?: React.CSSProperties;
}

export function Ribbon(props: RibbonProps): JSX.Element;
