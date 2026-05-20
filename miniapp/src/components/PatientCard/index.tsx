import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import type { Patient } from '@/types';
import { GENDER_OPTIONS } from '@/constants';
import './index.scss';

interface Props {
  patient: Patient;
  readonly?: boolean;
}

export default function PatientCard({ patient, readonly }: Props) {
  const genderLabel =
    GENDER_OPTIONS.find((g) => g.value === patient.gender)?.label || '未知';

  return (
    <View
      className="patient-card card"
      onClick={() => {
        if (!readonly) {
          Taro.navigateTo({
            url: `/pages/patient/edit/index?id=${patient.id}`,
          });
        }
      }}
    >
      <View className="patient-card-header">
        <Text className="patient-card-name">{patient.name}</Text>
        <Text className="tag">{genderLabel}</Text>
        {patient.bloodType && (
          <Text className="tag">{patient.bloodType}</Text>
        )}
      </View>
      {patient.birthDate && (
        <Text className="patient-card-row">出生：{patient.birthDate}</Text>
      )}
      {patient.allergyHistory && (
        <Text className="patient-card-row warn">
          过敏史：{patient.allergyHistory}
        </Text>
      )}
      {patient.emergencyContact && (
        <Text className="patient-card-row">
          紧急联系：{patient.emergencyContact}{' '}
          {patient.emergencyPhone || ''}
        </Text>
      )}
      {!readonly && (
        <Text className="patient-card-edit">点击编辑 ›</Text>
      )}
    </View>
  );
}
