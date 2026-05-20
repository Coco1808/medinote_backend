import { Cell, Tag } from '@taroify/core';
import Taro from '@tarojs/taro';
import type { Patient } from '@/types';
import { GENDER_OPTIONS } from '@/constants';
import './PatientInfoCard.scss';

interface Props {
  patient: Patient;
  readonly?: boolean;
}

export function PatientInfoCard({ patient, readonly }: Props) {
  const genderLabel =
    GENDER_OPTIONS.find((g) => g.value === patient.gender)?.label || '未知';

  const goEdit = () => {
    if (!readonly) {
      Taro.navigateTo({ url: `/pages/patient/edit/index?id=${patient.id}` });
    }
  };

  return (
    <Cell.Group inset className="ui-patient-card" onClick={goEdit}>
      <Cell
        title={patient.name}
        clickable={!readonly}
        isLink={!readonly}
        brief={
          [
            patient.birthDate && `出生 ${patient.birthDate}`,
            patient.emergencyContact &&
              `紧急联系 ${patient.emergencyContact}`,
          ]
            .filter(Boolean)
            .join(' · ') || '点击完善档案信息'
        }
      >
        <Cell.Value>
          <Tag color="primary" variant="outlined" style={{ marginRight: 8 }}>
            {genderLabel}
          </Tag>
          {patient.bloodType && (
            <Tag color="success" variant="outlined">
              {patient.bloodType}
            </Tag>
          )}
        </Cell.Value>
      </Cell>
      {patient.allergyHistory && (
        <Cell title="过敏史">
          <Cell.Value className="ui-patient-card__warn">
            {patient.allergyHistory}
          </Cell.Value>
        </Cell>
      )}
    </Cell.Group>
  );
}
