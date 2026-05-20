import { useState } from 'react';
import { Cell, ActionSheet } from '@taroify/core';
import { ArrowDown } from '@taroify/icons';
import { useAppStore } from '@/store/app';
import './PatientPicker.scss';

export function PatientPicker() {
  const patients = useAppStore((s) => s.patients);
  const currentPatient = useAppStore((s) => s.currentPatient);
  const setCurrentPatient = useAppStore((s) => s.setCurrentPatient);
  const [open, setOpen] = useState(false);

  if (patients.length === 0) return null;

  if (patients.length === 1 && currentPatient) {
    return (
      <Cell className="ui-patient-picker ui-patient-picker--single" title="当前患者">
        <Cell.Value>{currentPatient.name}</Cell.Value>
      </Cell>
    );
  }

  return (
    <>
      <Cell
        className="ui-patient-picker"
        title="当前患者"
        clickable
        rightIcon={<ArrowDown />}
        onClick={() => setOpen(true)}
      >
        <Cell.Value>{currentPatient?.name || '请选择'}</Cell.Value>
      </Cell>
      <ActionSheet open={open} onClose={setOpen} onCancel={() => setOpen(false)}>
        <ActionSheet.Header>选择患者</ActionSheet.Header>
        {patients.map((p) => (
          <ActionSheet.Action
            key={p.id}
            name={p.name}
            value={p.id}
            onClick={async () => {
              await setCurrentPatient(p.id);
              setOpen(false);
            }}
          />
        ))}
        <ActionSheet.Button type="cancel">取消</ActionSheet.Button>
      </ActionSheet>
    </>
  );
}
