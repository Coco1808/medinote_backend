import { Picker, View } from '@tarojs/components';
import { Cell } from '@taroify/core';
import './FormField.scss';

interface Props {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}

export function FormPickerField({ label, value, options, onChange }: Props) {
  const index = Math.max(0, options.indexOf(value));
  const display = value || '请选择';

  if (options.length === 0) {
    return (
      <Cell title={label}>
        <View className="ui-form-field__value ui-form-field__value--muted">无可选项</View>
      </Cell>
    );
  }

  return (
    <Picker
      mode="selector"
      range={options}
      value={index}
      onChange={(e) => {
        const i = Number(e.detail.value);
        if (options[i] !== undefined) onChange(options[i]);
      }}
    >
      <Cell title={label} isLink clickable>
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
