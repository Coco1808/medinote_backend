import { Switch, Field } from '@taroify/core';

interface Props {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}

export function FormSwitchField({ label, checked, onChange }: Props) {
  return (
    <Field label={label}>
      <Switch checked={checked} onChange={onChange} />
    </Field>
  );
}
