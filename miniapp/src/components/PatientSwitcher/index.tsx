import { View, Text, Picker } from '@tarojs/components';
import { useAppStore } from '@/store/app';

export default function PatientSwitcher() {
  const patients = useAppStore((s) => s.patients);
  const currentPatient = useAppStore((s) => s.currentPatient);
  const setCurrentPatient = useAppStore((s) => s.setCurrentPatient);

  if (patients.length <= 1) {
    return currentPatient ? (
      <View className="patient-switcher">
        <Text className="patient-switcher-name">{currentPatient.name}</Text>
      </View>
    ) : null;
  }

  const names = patients.map((p) => p.name);
  const index = patients.findIndex((p) => p.id === currentPatient?.id);

  return (
    <Picker
      mode="selector"
      range={names}
      value={index >= 0 ? index : 0}
      onChange={(e) => {
        const i = Number(e.detail.value);
        setCurrentPatient(patients[i].id);
      }}
    >
      <View className="patient-switcher">
        <Text className="patient-switcher-name">
          {currentPatient?.name || '选择患者'}
        </Text>
        <Text className="patient-switcher-arrow"> ▾</Text>
      </View>
    </Picker>
  );
}
