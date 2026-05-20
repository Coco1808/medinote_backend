import { useState, useEffect } from 'react';
import { View } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import { Form, Cell } from '@taroify/core';
import {
  PageContainer,
  FormInputField,
  FormTextareaField,
  FormDateField,
  FormSwitchField,
  FormActions,
} from '@/ui';
import { checkupApi } from '@/services/checkup';
import { usePatientId } from '@/hooks/usePatientId';
import { showSuccess, showFail } from '@/utils/toast';

export default function CheckupFormPage() {
  const router = useRouter();
  const itemId = router.params.id;
  const patientId = usePatientId();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    itemName: '',
    institution: '',
    scheduledDate: '',
    notes: '',
    status: false,
    completedDate: '',
    resultSummary: '',
    reminderEnabled: true,
  });

  useEffect(() => {
    if (itemId && patientId) {
      checkupApi.list(patientId).then((res) => {
        const c = res.items.find((x) => x.id === itemId);
        if (c) {
          setForm({
            itemName: c.itemName,
            institution: c.institution || '',
            scheduledDate: c.scheduledDate,
            notes: c.notes || '',
            status: c.status === 1,
            completedDate: c.completedDate || '',
            resultSummary: c.resultSummary || '',
            reminderEnabled: true,
          });
        }
      });
    }
  }, [itemId, patientId]);

  const set = (k: string, v: unknown) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async () => {
    if (!patientId || !form.itemName || !form.scheduledDate) {
      showFail('请填写检查项目和日期');
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        status: form.status ? 1 : 0,
        reminderEnabled: form.reminderEnabled ? 1 : 0,
      };
      if (itemId) {
        await checkupApi.update(patientId, itemId, payload);
      } else {
        await checkupApi.create(patientId, payload);
      }
      showSuccess('已保存');
      setTimeout(() => Taro.navigateBack(), 500);
    } catch (e: unknown) {
      showFail(e instanceof Error ? e.message : '保存失败');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageContainer className="form-page">
      <Form>
        <Cell.Group inset>
          <FormInputField label="检查项目" required value={form.itemName} onChange={(v) => set('itemName', v)} />
          <FormInputField label="检查机构" value={form.institution} onChange={(v) => set('institution', v)} />
          <FormDateField label="计划日期" required value={form.scheduledDate} onChange={(v) => set('scheduledDate', v)} />
          <FormTextareaField label="注意事项" value={form.notes} onChange={(v) => set('notes', v)} placeholder="空腹、停药等" />
          <FormSwitchField label="已完成" checked={form.status} onChange={(v) => set('status', v)} />
          {form.status && (
            <>
              <FormDateField label="完成日期" value={form.completedDate} onChange={(v) => set('completedDate', v)} />
              <FormTextareaField label="结果摘要" value={form.resultSummary} onChange={(v) => set('resultSummary', v)} />
            </>
          )}
        </Cell.Group>
      </Form>
      <View style={{ height: 160 }} />
      <FormActions loading={submitting} onSubmit={submit} />
    </PageContainer>
  );
}
