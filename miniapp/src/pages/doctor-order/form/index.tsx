import { useState, useEffect } from 'react';
import { View } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import { Form, Cell } from '@taroify/core';
import {
  PageContainer,
  FormTextareaField,
  FormDateField,
  FormPickerField,
  FormSwitchField,
  FormActions,
} from '@/ui';
import { doctorOrderApi } from '@/services/doctorOrder';
import { usePatientId } from '@/hooks/usePatientId';
import { ORDER_CATEGORIES } from '@/constants';
import { showSuccess, showFail } from '@/utils/toast';

export default function DoctorOrderFormPage() {
  const router = useRouter();
  const orderId = router.params.id;
  const patientId = usePatientId();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    content: '',
    category: '饮食建议',
    isStarred: false,
    isTodo: false,
    todoDate: '',
  });

  useEffect(() => {
    if (orderId && patientId) {
      doctorOrderApi.list(patientId).then((res) => {
        const o = res.items.find((x) => x.id === orderId);
        if (o) {
          setForm({
            content: o.content,
            category: o.category || '饮食建议',
            isStarred: o.isStarred === 1,
            isTodo: o.isTodo === 1,
            todoDate: o.todoDate || '',
          });
        }
      });
    }
  }, [orderId, patientId]);

  const set = (k: string, v: unknown) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async () => {
    if (!patientId || !form.content.trim()) {
      showFail('请填写内容');
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        content: form.content,
        category: form.category,
        isStarred: form.isStarred ? 1 : 0,
        isTodo: form.isTodo ? 1 : 0,
        todoDate: form.todoDate || undefined,
      };
      if (orderId) {
        await doctorOrderApi.update(patientId, orderId, payload);
      } else {
        await doctorOrderApi.create(patientId, payload);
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
            label="分类"
            value={form.category}
            options={ORDER_CATEGORIES}
            onChange={(v) => set('category', v)}
          />
          <FormTextareaField label="内容" value={form.content} onChange={(v) => set('content', v)} />
          <FormSwitchField label="星标重要" checked={form.isStarred} onChange={(v) => set('isStarred', v)} />
          <FormSwitchField label="设为待办" checked={form.isTodo} onChange={(v) => set('isTodo', v)} />
          {form.isTodo && (
            <FormDateField label="待办日期" value={form.todoDate} onChange={(v) => set('todoDate', v)} />
          )}
        </Cell.Group>
      </Form>
      <View style={{ height: 160 }} />
      <FormActions loading={submitting} onSubmit={submit} />
    </PageContainer>
  );
}
