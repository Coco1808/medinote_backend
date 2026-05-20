import { useState, useEffect } from 'react';
import { View } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import { Form, Cell, Tag, Flex, Button, Popup, DatetimePicker } from '@taroify/core';
import {
  PageContainer,
  FormInputField,
  FormTextareaField,
  FormDateField,
  FormPickerField,
  FormSwitchField,
  FormActions,
} from '@/ui';
import { medicationApi } from '@/services/medication';
import { usePatientId } from '@/hooks/usePatientId';
import { MEAL_TIMING_OPTIONS } from '@/constants';
import { showSuccess, showFail } from '@/utils/toast';

export default function MedicationFormPage() {
  const router = useRouter();
  const medId = router.params.id;
  const patientId = usePatientId();
  const [submitting, setSubmitting] = useState(false);
  const [timePickerOpen, setTimePickerOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    dosage: '每次1片',
    frequency: '每日2次',
    mealTiming: '餐后',
    timesOfDay: ['08:00', '20:00'] as string[],
    startDate: '',
    endDate: '',
    remark: '',
    reminderEnabled: true,
  });

  useEffect(() => {
    if (medId && patientId) {
      medicationApi.list(patientId).then((res) => {
        const m = res.items.find((x) => x.id === medId);
        if (m) {
          setForm({
            name: m.name,
            dosage: m.dosage || '',
            frequency: m.frequency || '',
            mealTiming: m.mealTiming || '餐后',
            timesOfDay: m.timesOfDay || ['08:00', '20:00'],
            startDate: m.startDate,
            endDate: m.endDate || '',
            remark: m.remark || '',
            reminderEnabled: m.reminderEnabled !== 0,
          });
        }
      });
    }
  }, [medId, patientId]);

  const set = (k: string, v: unknown) => setForm((f) => ({ ...f, [k]: v }));

  const addTime = (time: string) => {
    const t = time.slice(0, 5);
    if (t && !form.timesOfDay.includes(t)) {
      set('timesOfDay', [...form.timesOfDay, t]);
    }
  };

  const removeTime = (t: string) => {
    set(
      'timesOfDay',
      form.timesOfDay.filter((x) => x !== t),
    );
  };

  const submit = async () => {
    if (!patientId || !form.name || !form.startDate) {
      showFail('请填写药品名称和开始日期');
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        reminderEnabled: form.reminderEnabled ? 1 : 0,
        endDate: form.endDate || undefined,
      };
      if (medId) {
        await medicationApi.update(patientId, medId, payload);
      } else {
        await medicationApi.create(patientId, payload);
      }
      showSuccess('已保存，提醒已自动生成');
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
          <FormInputField label="药品名称" required value={form.name} onChange={(v) => set('name', v)} />
          <FormInputField label="用法用量" value={form.dosage} onChange={(v) => set('dosage', v)} />
          <FormInputField label="频次" value={form.frequency} onChange={(v) => set('frequency', v)} />
          <FormPickerField
            label="服用时段"
            value={form.mealTiming}
            options={MEAL_TIMING_OPTIONS}
            onChange={(v) => set('mealTiming', v)}
          />
          <Cell title="每日提醒时刻">
            <Flex wrap="wrap" gap={8}>
              {form.timesOfDay.map((t) => (
                <Tag key={t} closeable onClose={() => removeTime(t)}>
                  {t}
                </Tag>
              ))}
              <Button size="small" hairline onClick={() => setTimePickerOpen(true)}>
                + 添加时刻
              </Button>
            </Flex>
          </Cell>
          <Popup open={timePickerOpen} rounded placement="bottom" onClose={setTimePickerOpen}>
            <DatetimePicker
              type="time"
              onConfirm={(v) => {
                addTime(
                  `${String((v as Date).getHours()).padStart(2, '0')}:${String((v as Date).getMinutes()).padStart(2, '0')}`,
                );
                setTimePickerOpen(false);
              }}
              onCancel={() => setTimePickerOpen(false)}
            >
              <DatetimePicker.Toolbar>
                <DatetimePicker.Button>取消</DatetimePicker.Button>
                <DatetimePicker.Title>选择时刻</DatetimePicker.Title>
                <DatetimePicker.Button>确认</DatetimePicker.Button>
              </DatetimePicker.Toolbar>
            </DatetimePicker>
          </Popup>
          <FormDateField label="疗程开始" required value={form.startDate} onChange={(v) => set('startDate', v)} />
          <FormDateField label="疗程结束" value={form.endDate} onChange={(v) => set('endDate', v)} />
          <FormSwitchField
            label="开启用药提醒"
            checked={form.reminderEnabled}
            onChange={(v) => set('reminderEnabled', v)}
          />
          <FormTextareaField label="备注" value={form.remark} onChange={(v) => set('remark', v)} />
        </Cell.Group>
      </Form>
      <View style={{ height: 160 }} />
      <FormActions loading={submitting} onSubmit={submit} />
    </PageContainer>
  );
}
