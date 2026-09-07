export interface LogoProps {
  /** Path to the logo raster, relative to the consuming page. */
  src?: string;
  /** Badge diameter in px; the wordmark scales from it. */
  size?: number;
  showText?: boolean;
  tone?: 'navy' | 'onDark';
  style?: React.CSSProperties;
}

export function Logo(props: LogoProps): JSX.Element;
