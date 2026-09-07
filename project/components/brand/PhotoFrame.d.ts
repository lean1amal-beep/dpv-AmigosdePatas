export interface PhotoFrameProps {
  /** Image URL. Omit to render the labelled empty slot. */
  src?: string;
  alt?: string;
  /** Slot caption describing the photo that belongs here. */
  label?: string;
  /** Overlaid caption on a bottom scrim (only with `src`, or over the slot). */
  caption?: string;
  /** `onDark` lightens the empty-slot caption for navy grounds. */
  tone?: 'light' | 'onDark';
  /** CSS aspect-ratio, e.g. "4 / 3", "1 / 1", "3 / 4". */
  ratio?: string;
  radius?: string;
  style?: React.CSSProperties;
}

export function PhotoFrame(props: PhotoFrameProps): JSX.Element;
