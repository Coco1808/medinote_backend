import { Picker, View } from '@tarojs/components';
import { Cell } from '@taroify/core';
import './FormField.scss';

interface Props {
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  placeholder?: string;
}

export function FormDateField({
  label,
  value,
  onChange,
  required,
  placeholder,
}: Props) {
  const display = value || placeholder || '请选择';

  return (
    <Picker
      mode="date"
      value={value || ''}
      onChange={(e) => onChange(e.detail.value)}
    >
      <Cell
        title={required ? `${label} *` : label}
        isLink
        clickable
      >
        <View
          className="ui-form-field__value"
          style={{ color: value ? '#323233' : '#c8c9cc' }}
        >
          {display}
        </View>
      </Cell>
    </Picker>
  );
}
