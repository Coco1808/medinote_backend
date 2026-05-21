import { useState, useEffect } from 'react';
import { View } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import {
  PageContainer,
  FormGroup,
  FormInputField,
  FormTextareaField,
  FormDateField,
  FormPickerField,
  FormActions,
} from '@/ui';
import { patientApi } from '@/services/patient';
import { useAppStore } from '@/store/app';
import { GENDER_OPTIONS } from '@/constants';
import { showSuccess, showFail } from '@/utils/toast';
import { navigateBackAfterSave } from '@/utils/navigate';
import { afterFirstPaint } from '@/utils/render';

export default function PatientEditPage() {
  const router = useRouter();
  const id = router.params.id;
  const loadPatients = useAppStore((s) => s.loadPatients);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: '',
    genderLabel: '未知',
    birthDate: '',
    bloodType: '',
    allergyHistory: '',
    majorMedicalHistory: '',
    emergencyContact: '',
    emergencyPhone: '',
  });

  useEffect(() => {
    if (id) {
      patientApi.get(id).then((p) => {
        afterFirstPaint(() => {
          setForm({
            name: p.name,
            genderLabel:
              GENDER_OPTIONS.find((g) => g.value === p.gender)?.label || '未知',
            birthDate: p.birthDate || '',
            bloodType: p.bloodType || '',
            allergyHistory: p.allergyHistory || '',
            majorMedicalHistory: p.majorMedicalHistory || '',
            emergencyContact: p.emergencyContact || '',
            emergencyPhone: p.emergencyPhone || '',
          });
        });
      });
    }
  }, [id]);

  const set = (key: string, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const submit = async () => {
    if (!form.name.trim()) {
      showFail('请填写姓名');
      return;
    }
    const gender = GENDER_OPTIONS.find((g) => g.label === form.genderLabel)?.value ?? 0;
    const payload = {
      name: form.name,
      gender,
      birthDate: form.birthDate || undefined,
      bloodType: form.bloodType,
      allergyHistory: form.allergyHistory,
      majorMedicalHistory: form.majorMedicalHistory,
      emergencyContact: form.emergencyContact,
      emergencyPhone: form.emergencyPhone,
    };
    setSubmitting(true);
    try {
      if (id) {
        await patientApi.update(id, payload);
      } else {
        await patientApi.create({ ...payload, isSelf: 1 });
      }
      await loadPatients();
      showSuccess('保存成功');
      navigateBackAfterSave();
    } catch (e: unknown) {
      showFail(e instanceof Error ? e.message : '保存失败');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageContainer className="form-page">
      <FormGroup>
          <FormInputField
            label="姓名"
            required
            value={form.name}
            onChange={(v) => set('name', v)}
          />
          <FormPickerField
            label="性别"
            value={form.genderLabel}
            options={GENDER_OPTIONS.map((g) => g.label)}
            onChange={(v) => set('genderLabel', v)}
          />
          <FormDateField
            label="出生日期"
            value={form.birthDate}
            onChange={(v) => set('birthDate', v)}
          />
          <FormInputField
            label="血型"
            value={form.bloodType}
            placeholder="如 A型"
            onChange={(v) => set('bloodType', v)}
          />
          <FormTextareaField
            label="过敏史"
            value={form.allergyHistory}
            onChange={(v) => set('allergyHistory', v)}
          />
          <FormTextareaField
            label="既往重大病史"
            value={form.majorMedicalHistory}
            onChange={(v) => set('majorMedicalHistory', v)}
          />
          <FormInputField
            label="紧急联系人"
            value={form.emergencyContact}
            onChange={(v) => set('emergencyContact', v)}
          />
          <FormInputField
            label="紧急联系电话"
            type="number"
            value={form.emergencyPhone}
            onChange={(v) => set('emergencyPhone', v)}
          />
      </FormGroup>
      <View style={{ height: 160 }} />
      <FormActions submitText="保存" loading={submitting} onSubmit={submit} />
    </PageContainer>
  );
}
