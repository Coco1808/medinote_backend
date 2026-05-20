import { useState, useEffect } from 'react';
import { View } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import { Form, Cell } from '@taroify/core';
import {
  PageContainer,
  FormInputField,
  FormTextareaField,
  FormDateField,
  FormPickerField,
  FormActions,
} from '@/ui';
import { reminderApi } from '@/services/reminder';
import { usePatientId } from '@/hooks/usePatientId';
import { REMINDER_TYPES, REPEAT_TYPES } from '@/constants';
import { showSuccess, showFail } from '@/utils/toast';

export default function ReminderFormPage() {
  const router = useRouter();
  const reminderId = router.params.id;
  const patientId = usePatientId();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    typeLabel: '自定义',
    type: 'custom',
    title: '',
    content: '',
    triggerTime: '08:00:00',
    startDate: '',
    endDate: '',
    repeatLabel: '每天',
    repeatType: 'daily',
  });

  useEffect(() => {
    if (reminderId && patientId) {
      reminderApi.list(patientId).then((res) => {
        const r = res.items.find((x) => x.id === reminderId);
        if (r) {
          setForm({
            type: r.type,
            typeLabel: REMINDER_TYPES.find((t) => t.value === r.type)?.label || r.type,
            title: r.title,
            content: r.content || '',
            triggerTime: r.triggerTime,
            startDate: r.startDate,
            endDate: r.endDate || '',
            repeatType: r.repeatType,
            repeatLabel:
              REPEAT_TYPES.find((t) => t.value === r.repeatType)?.label || r.repeatType,
          });
        }
      });
    }
  }, [reminderId, patientId]);

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async () => {
    if (!patientId || !form.title || !form.startDate) {
      showFail('请填写标题和开始日期');
      return;
    }
    setSubmitting(true);
    try {
      const data = {
        type: form.type,
        title: form.title,
        content: form.content,
        triggerTime: form.triggerTime,
        startDate: form.startDate,
        endDate: form.endDate || undefined,
        repeatType: form.repeatType,
      };
      if (reminderId) {
        await reminderApi.update(patientId, reminderId, data);
      } else {
        await reminderApi.create(patientId, data);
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
          <FormPickerField
            label="类型"
            value={form.typeLabel}
            options={REMINDER_TYPES.map((t) => t.label)}
            onChange={(label) => {
              const t = REMINDER_TYPES.find((x) => x.label === label);
              setForm((f) => ({
                ...f,
                typeLabel: label,
                type: t?.value || 'custom',
              }));
            }}
          />
          <FormInputField label="标题" required value={form.title} onChange={(v) => set('title', v)} />
          <FormTextareaField label="说明" value={form.content} onChange={(v) => set('content', v)} />
          <FormInputField
            label="触发时刻"
            value={form.triggerTime.slice(0, 5)}
            placeholder="08:00"
            onChange={(v) => set('triggerTime', v.length === 5 ? `${v}:00` : v)}
          />
          <FormPickerField
            label="重复"
            value={form.repeatLabel}
            options={REPEAT_TYPES.map((t) => t.label)}
            onChange={(label) => {
              const t = REPEAT_TYPES.find((x) => x.label === label);
              setForm((f) => ({
                ...f,
                repeatLabel: label,
                repeatType: t?.value || 'daily',
              }));
            }}
          />
          <FormDateField label="开始日期" required value={form.startDate} onChange={(v) => set('startDate', v)} />
          <FormDateField label="结束日期" value={form.endDate} onChange={(v) => set('endDate', v)} />
        </Cell.Group>
      </Form>
      <View style={{ height: 160 }} />
      <FormActions loading={submitting} onSubmit={submit} />
    </PageContainer>
  );
}
