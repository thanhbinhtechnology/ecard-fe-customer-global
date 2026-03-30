export interface FormFieldProps<T = any> {
  label: string;
  required?: boolean;
  value: T;
  placeholder?: string;
  onChange: (value: T) => void;
}
