import { Cell, Switch } from '@taroify/core';

interface Props {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}

export function FormSwitchField({ label, checked, onChange }: Props) {
  return (
    <Cell title={label}>
      <Switch checked={checked} onChange={onChange} />
    </Cell>
  );
}
