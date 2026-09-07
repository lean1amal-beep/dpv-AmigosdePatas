export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Uppercase field label. */
  label?: string;
  /** Helper text under the field. */
  hint?: string;
  /** Error message; also turns the border red. */
  error?: string;
}

export function Input(props: InputProps): JSX.Element;
