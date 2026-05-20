import { useState } from 'react';
import { useDidShow } from '@tarojs/taro';
import { Cell, Steps, Loading, Flex } from '@taroify/core';
import { PageContainer, PatientPicker, SectionCard, EmptyState, AppTabs } from '@/ui';
import { useAppStore } from '@/store/app';
import { timelineApi } from '@/services/timeline';
import { formatDate } from '@/utils/auth';
import type { TimelineEvent } from '@/types';

const RANGE_TABS = [
  { key: 'week', title: '近一周' },
  { key: 'month', title: '近一月' },
];

const TYPE_LABEL: Record<string, string> = {
  visit: '就诊',
  medication: '用药',
  checkup: '检查',
  followup: '复诊',
  doctor_order: '医嘱',
  reminder: '提醒',
};

export default function TimelinePage() {
  const currentPatient = useAppStore((s) => s.currentPatient);
  const [range, setRange] = useState<'week' | 'month'>('week');
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [loading, setLoading] = useState(false);

  const getRange = () => {
    const to = new Date();
    const from = new Date();
    if (range === 'week') from.setDate(from.getDate() - 7);
    else from.setMonth(from.getMonth() - 1);
    return { from: formatDate(from), to: formatDate(to) };
  };

  const load = async () => {
    if (!currentPatient) return;
    setLoading(true);
    const { from, to } = getRange();
    try {
      const res = await timelineApi.get(currentPatient.id, from, to);
      setEvents(res.items || []);
    } catch {
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  useDidShow(() => {
    load();
  });

  return (
    <PageContainer>
      <PatientPicker />
      <AppTabs
        items={RANGE_TABS}
        active={range}
        onChange={(k) => {
          setRange(k);
          setTimeout(load, 0);
        }}
      />
      <SectionCard title="健康时间轴">
        {loading ? (
          <Flex align="center" justify="center" style={{ padding: 48 }}>
            <Loading>加载中...</Loading>
          </Flex>
        ) : !currentPatient ? (
          <EmptyState description="请先选择患者" />
        ) : events.length === 0 ? (
          <EmptyState description="该时段暂无事件" />
        ) : (
          <Steps direction="vertical" active={-1} className="timeline-steps">
            {events.map((e, i) => (
              <Steps.Step key={`${e.id}-${i}`}>
                <Cell title={e.title} brief={`${TYPE_LABEL[e.type] || e.type} · ${e.date}`} />
              </Steps.Step>
            ))}
          </Steps>
        )}
      </SectionCard>
    </PageContainer>
  );
}
