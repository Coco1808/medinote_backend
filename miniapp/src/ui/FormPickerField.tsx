import { useState } from 'react';
import { Cell, Picker, Popup, Field } from '@taroify/core';

interface Props {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}

export function FormPickerField({ label, value, options, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const index = Math.max(0, options.indexOf(value));

  return (
    <>
      <Field label={label} isLink clickable onClick={() => setOpen(true)}>
        <Cell.Value>{value || '请选择'}</Cell.Value>
      </Field>
      <Popup open={open} rounded placement="bottom" onClose={setOpen}>
        <Picker
          columns={options}
          defaultValue={options[index]}
          onConfirm={(v) => {
            onChange(String(v[0]));
            setOpen(false);
          }}
          onCancel={() => setOpen(false)}
        >
          <Picker.Toolbar>
            <Picker.Button>取消</Picker.Button>
            <Picker.Title>{label}</Picker.Title>
            <Picker.Button>确认</Picker.Button>
          </Picker.Toolbar>
        </Picker>
      </Popup>
    </>
  );
}
