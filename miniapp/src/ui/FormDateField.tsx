import { useState } from 'react';
import { Cell, DatetimePicker, Popup, Field } from '@taroify/core';

interface Props {
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  placeholder?: string;
}

function formatDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function FormDateField({
  label,
  value,
  onChange,
  required,
  placeholder,
}: Props) {
  const [open, setOpen] = useState(false);
  const dateValue = value ? new Date(value) : new Date();

  return (
    <>
      <Field
        label={required ? `${label} *` : label}
        isLink
        clickable
        onClick={() => setOpen(true)}
      >
        <InputDisplay value={value} placeholder={placeholder || '请选择'} />
      </Field>
      <Popup open={open} rounded placement="bottom" onClose={setOpen}>
        <DatetimePicker
          type="date"
          value={dateValue}
          onConfirm={(d) => {
            onChange(formatDate(d as Date));
            setOpen(false);
          }}
          onCancel={() => setOpen(false)}
        >
          <DatetimePicker.Toolbar>
            <DatetimePicker.Button>取消</DatetimePicker.Button>
            <DatetimePicker.Title>{label}</DatetimePicker.Title>
            <DatetimePicker.Button>确认</DatetimePicker.Button>
          </DatetimePicker.Toolbar>
        </DatetimePicker>
      </Popup>
    </>
  );
}

function InputDisplay({
  value,
  placeholder,
}: {
  value: string;
  placeholder: string;
}) {
  return (
    <Cell.Value style={{ color: value ? '#323233' : '#c8c9cc' }}>
      {value || placeholder}
    </Cell.Value>
  );
}
