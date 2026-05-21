import { Input } from '@tarojs/components';
import { Cell } from '@taroify/core';
import './FormField.scss';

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
    <Cell title={required ? `${label} *` : label}>
      <Input
        className="ui-form-field__input"
        value={value}
        type={type}
        placeholder={placeholder || `请输入${label}`}
        onInput={(e) => onChange(e.detail.value)}
      />
    </Cell>
  );
}
