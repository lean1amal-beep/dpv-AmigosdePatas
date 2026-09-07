export interface CircleFrameProps {
  /** Image URL. Omit to render a labelled empty slot. */
  src?: string;
  alt?: string;
  /** Outer diameter in px. */
  size?: number;
  ring?: 'navy' | 'blue' | 'sky';
  /** Placeholder caption shown when `src` is missing, e.g. "Equipe". */
  label?: string;
  style?: React.CSSProperties;
}

export function CircleFrame(props: CircleFrameProps): JSX.Element;
