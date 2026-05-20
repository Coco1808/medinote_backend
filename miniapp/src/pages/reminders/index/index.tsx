import { useState } from 'react';
import Taro, { useDidShow } from '@tarojs/taro';
import { Cell, Tag, Dialog, Button, Flex } from '@taroify/core';
import {
  PageContainer,
  PatientPicker,
  SectionCard,
  EmptyState,
  FabAdd,
} from '@/ui';
import { useAppStore } from '@/store/app';
import { reminderApi } from '@/services/reminder';
import { REMINDER_TYPES } from '@/constants';
import type { Reminder } from '@/types';
import { showSuccess } from '@/utils/toast';

export default function RemindersPage() {
  const currentPatient = useAppStore((s) => s.currentPatient);
  const isOwner = useAppStore((s) => s.isOwner);
  const [items, setItems] = useState<Reminder[]>([]);

  const load = async () => {
    if (!currentPatient) return;
    try {
      const res = await reminderApi.list(currentPatient.id);
      setItems(res.items || []);
    } catch {
      setItems([]);
    }
  };

  useDidShow(() => {
    load();
  });

  const typeLabel = (t: string) =>
    REMINDER_TYPES.find((x) => x.value === t)?.label || t;

  const remove = (id: string) => {
    if (!currentPatient) return;
    Dialog.confirm({
      title: '删除提醒',
      message: '确定删除此提醒？',
      onConfirm: async () => {
        await reminderApi.remove(currentPatient.id, id);
        showSuccess('已删除');
        load();
      },
    });
  };

  return (
    <PageContainer withFab={isOwner && !!currentPatient}>
      <PatientPicker />
      <SectionCard title="提醒列表">
        {!currentPatient ? (
          <EmptyState description="请先创建患者档案" />
        ) : items.length === 0 ? (
          <EmptyState description="暂无提醒，添加用药可自动生成" />
        ) : (
          <Cell.Group inset>
            {items.map((r) => (
              <Cell
                key={r.id}
                title={r.title}
                brief={`每日 ${r.triggerTime?.slice(0, 5)} · ${r.repeatType}`}
                clickable={isOwner}
                isLink={isOwner}
                onClick={() =>
                  isOwner &&
                  Taro.navigateTo({
                    url: `/pages/reminder/form/index?id=${r.id}`,
                  })
                }
              >
                <Cell.Value>
                  <Tag color="primary" variant="outlined">
                    {typeLabel(r.type)}
                  </Tag>
                </Cell.Value>
                {isOwner && (
                  <Flex justify="end" style={{ marginTop: 8 }}>
                    <Button
                      size="small"
                      color="danger"
                      hairline
                      onClick={(e) => {
                        e.stopPropagation?.();
                        remove(r.id);
                      }}
                    >
                      删除
                    </Button>
                  </Flex>
                )}
              </Cell>
            ))}
          </Cell.Group>
        )}
      </SectionCard>
      {isOwner && currentPatient && (
        <FabAdd onClick={() => Taro.navigateTo({ url: '/pages/reminder/form/index' })} />
      )}
    </PageContainer>
  );
}
