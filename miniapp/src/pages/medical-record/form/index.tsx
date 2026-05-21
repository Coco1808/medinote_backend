import { useState, useEffect } from 'react';
import { View } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import { Dialog } from '@taroify/core';
import {
  PageContainer,
  FormGroup,
  FormInputField,
  FormTextareaField,
  FormDateField,
  FormActions,
} from '@/ui';
import { medicalApi } from '@/services/medical';
import { usePatientId } from '@/hooks/usePatientId';
import { showSuccess, showFail } from '@/utils/toast';
import { navigateBackAfterSave, safeNavigateBack } from '@/utils/navigate';

export default function MedicalRecordFormPage() {
  const router = useRouter();
  const recordId = router.params.id;
  const patientId = usePatientId();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    visitDate: '',
    hospital: '',
    department: '',
    doctorName: '',
    chiefComplaint: '',
    diagnosis: '',
    nextFollowup: '',
  });

  useEffect(() => {
    if (recordId && patientId) {
      medicalApi.list(patientId).then((list) => {
        const r = list.find((x) => x.id === recordId);
        if (r) {
          setForm({
            visitDate: r.visitDate,
            hospital: r.hospital || '',
            department: r.department || '',
            doctorName: r.doctorName || '',
            chiefComplaint: r.chiefComplaint || '',
            diagnosis: r.diagnosis || '',
            nextFollowup: r.nextFollowup || '',
          });
        }
      });
    }
  }, [recordId, patientId]);

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async () => {
    if (!patientId || !form.visitDate) {
      showFail('请填写就诊日期');
      return;
    }
    setSubmitting(true);
    try {
      if (recordId) {
        await medicalApi.update(patientId, recordId, form);
      } else {
        await medicalApi.create(patientId, form);
      }
      showSuccess('已保存');
      navigateBackAfterSave();
    } catch (e: unknown) {
      showFail(e instanceof Error ? e.message : '保存失败');
    } finally {
      setSubmitting(false);
    }
  };

  const remove = () => {
    if (!recordId || !patientId) return;
    Dialog.confirm({
      title: '确认删除',
      message: '删除后无法恢复',
      onConfirm: async () => {
        await medicalApi.remove(patientId, recordId);
        safeNavigateBack();
      },
    });
  };

  return (
    <PageContainer className="form-page">
      <FormGroup>
          <FormDateField
            label="就诊日期"
            required
            value={form.visitDate}
            onChange={(v) => set('visitDate', v)}
          />
          <FormInputField label="医院" value={form.hospital} onChange={(v) => set('hospital', v)} />
          <FormInputField label="科室" value={form.department} onChange={(v) => set('department', v)} />
          <FormInputField label="医生" value={form.doctorName} onChange={(v) => set('doctorName', v)} />
          <FormTextareaField label="主诉" value={form.chiefComplaint} onChange={(v) => set('chiefComplaint', v)} />
          <FormTextareaField label="诊断" value={form.diagnosis} onChange={(v) => set('diagnosis', v)} />
          <FormDateField label="下次复诊" value={form.nextFollowup} onChange={(v) => set('nextFollowup', v)} />
      </FormGroup>
      <View style={{ height: 160 }} />
      <FormActions
        loading={submitting}
        onSubmit={submit}
        onDelete={recordId ? remove : undefined}
      />
    </PageContainer>
  );
}
