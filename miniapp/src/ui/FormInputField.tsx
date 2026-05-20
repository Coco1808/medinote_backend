import { Input, Field } from '@taroify/core';

interface Props {
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  placeholder?: string;
  type?: 'text' | 'number' | 'idcard' | 'digit';
}

export function FormInputField({
  label,
  value,
  onChange,
  required,
  placeholder,
  type = 'text',
}: Props) {
  return (
    <Field label={required ? `${label} *` : label}>
      <Input
        value={value}
        placeholder={placeholder || `请输入${label}`}
        type={type}
        onChange={(e) => onChange(e.detail.value)}
      />
    </Field>
  );
}
