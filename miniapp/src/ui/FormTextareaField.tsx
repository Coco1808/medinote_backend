import { Textarea } from '@tarojs/components';
import { Cell } from '@taroify/core';
import './FormField.scss';

interface Props {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}

export function FormTextareaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 3,
}: Props) {
  return (
    <Cell title={label}>
      <Textarea
        className="ui-form-field__textarea"
        value={value}
        placeholder={placeholder || `请输入${label}`}
        maxlength={500}
        onInput={(e) => onChange(e.detail.value)}
        style={{ minHeight: `${rows * 48}rpx` }}
      />
    </Cell>
  );
}
