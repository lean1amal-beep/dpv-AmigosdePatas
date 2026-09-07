export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  /** Plain strings, or `{ value, label }` pairs. */
  options?: Array<string | { value: string; label: string }>;
}

export function Select(props: SelectProps): JSX.Element;
