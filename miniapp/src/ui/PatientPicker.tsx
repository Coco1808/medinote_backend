import { useState } from 'react';
import { View } from '@tarojs/components';
import { useDidHide } from '@tarojs/taro';
import { Cell, ActionSheet } from '@taroify/core';
import { useAppStore } from '@/store/app';
import './PatientPicker.scss';

export function PatientPicker() {
  const patients = useAppStore((s) => s.patients);
  const currentPatient = useAppStore((s) => s.currentPatient);
  const setCurrentPatient = useAppStore((s) => s.setCurrentPatient);
  const [open, setOpen] = useState(false);

  useDidHide(() => setOpen(false));

  if (patients.length === 0) {
    return <View className="ui-patient-picker ui-patient-picker--empty" />;
  }

  if (patients.length === 1 && currentPatient) {
    return (
      <Cell className="ui-patient-picker ui-patient-picker--single" title="当前患者">
        {currentPatient.name}
      </Cell>
    );
  }

  return (
    <View className="ui-patient-picker-wrap">
      <Cell
        className="ui-patient-picker"
        title="当前患者"
        clickable
        isLink
        arrowDirection="down"
        onClick={() => setOpen(true)}
      >
        {currentPatient?.name || '请选择'}
      </Cell>
      <ActionSheet
        open={open}
        onClose={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      >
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
    </View>
  );
}
