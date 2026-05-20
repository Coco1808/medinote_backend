import { Textarea, Field } from '@taroify/core';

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
    <Field label={label}>
      <Textarea
        value={value}
        placeholder={placeholder || `请输入${label}`}
        maxlength={500}
        onChange={(e) => onChange(e.detail.value)}
        style={{ minHeight: `${rows * 48}rpx` }}
      />
    </Field>
  );
}
