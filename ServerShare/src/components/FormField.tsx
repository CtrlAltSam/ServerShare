import type { ChangeEvent } from "react";

interface FormFieldProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  required?: boolean;
}

function FormField({
  id,
  label,
  type = "text",
  value,
  onChange,
  autoComplete,
  required = true,
}: FormFieldProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(event.target.value);
  }

  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={handleChange}
        autoComplete={autoComplete}
        required={required}
      />
    </div>
  );
}

export default FormField;
