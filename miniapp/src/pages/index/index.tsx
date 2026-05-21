import { useState } from 'react';
import { View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { Cell, Tag, Loading, Flex, Button } from '@taroify/core';
import {
  PageContainer,
  SectionCard,
  PatientPicker,
  EmptyState,
  ShortcutGrid,
} from '@/ui';
import { useAppStore } from '@/store/app';
import { reminderApi } from '@/services/reminder';
import { ensureLogin } from '@/utils/auth';
import { showSuccess, showFail } from '@/utils/toast';
import { afterFirstPaint } from '@/utils/render';
import { PHASE_LABELS } from '@/constants';
import { formatTime } from '@/utils/auth';
import type { ReminderLog } from '@/types';
import './index.scss';

export default function IndexPage() {
  const user = useAppStore((s) => s.user);
  const currentPatient = useAppStore((s) => s.currentPatient);
  const [logs, setLogs] = useState<ReminderLog[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const ok = await ensureLogin({ silent: true });
      if (!ok) {
        afterFirstPaint(() => setLoading(false));
        return;
      }
      await useAppStore.getState().hydrate();
      const res = await reminderApi.today();
      afterFirstPaint(() => {
        setLogs(res.items || []);
        setLoading(false);
      });
    } catch {
      afterFirstPaint(() => {
        setLogs([]);
        setLoading(false);
      });
    }
  };

  useDidShow(() => {
    setLoading(true);
    void load();
  });

  const handleConfirm = async (logId: string) => {
    try {
      await reminderApi.confirmLog(logId);
      showSuccess('已确认');
      load();
    } catch (e: unknown) {
      showFail(e instanceof Error ? e.message : '操作失败');
    }
  };

  const handleSnooze = async (logId: string, minutes: number) => {
    try {
      await reminderApi.snoozeLog(logId, minutes);
      showSuccess('已推迟');
      load();
    } catch (e: unknown) {
      showFail(e instanceof Error ? e.message : '操作失败');
    }
  };

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return '早上好';
    if (h < 18) return '下午好';
    return '晚上好';
  };

  return (
    <PageContainer className="index-page">
      <View className="index-hero">
        <View className="index-greeting">
          {greeting()}，{user?.nickName || '您好'}
        </View>
        {currentPatient && (
          <View className="index-sub">今日待办 · {currentPatient.name}</View>
        )}
      </View>

      <PatientPicker />

      <SectionCard title="今日提醒">
        {loading ? (
          <Flex align="center" justify="center" style={{ padding: 48 }}>
            <Loading>加载中...</Loading>
          </Flex>
        ) : logs.length === 0 ? (
          <EmptyState description="今日暂无待办提醒" />
        ) : (
          <Cell.Group inset>
            {logs.map((log) => (
              <Cell
                key={log.id}
                className="index-reminder-cell"
                title={
                  <View className="index-reminder-head">
                    <Tag color="primary" variant="outlined">
                      {PHASE_LABELS[log.phase] || log.phase}
                    </Tag>
                    <View className="index-reminder-time">
                      {formatTime(log.scheduledAt)}
                    </View>
                  </View>
                }
              >
                {log.confirmed ? (
                  <Tag color="success">已确认</Tag>
                ) : (
                  <Flex wrap="wrap" gap={8} className="index-reminder-actions">
                    <Button
                      size="small"
                      color="primary"
                      onClick={() => handleConfirm(log.id)}
                    >
                      确认
                    </Button>
                    <Button
                      size="small"
                      hairline
                      onClick={() => handleSnooze(log.id, 10)}
                    >
                      推迟10分
                    </Button>
                    <Button
                      size="small"
                      hairline
                      onClick={() => handleSnooze(log.id, 60)}
                    >
                      1小时
                    </Button>
                  </Flex>
                )}
              </Cell>
            ))}
          </Cell.Group>
        )}
      </SectionCard>

      <SectionCard title="快捷入口">
        <ShortcutGrid
          items={[
            {
              key: 'patient',
              text: '患者档案',
              onClick: () =>
                Taro.switchTab({ url: '/pages/patient/index/index' }),
            },
            {
              key: 'med',
              text: '添加用药',
              onClick: () =>
                Taro.navigateTo({ url: '/pages/medication/form/index' }),
            },
            {
              key: 'visit',
              text: '就诊记录',
              onClick: () =>
                Taro.navigateTo({ url: '/pages/medical-record/form/index' }),
            },
            {
              key: 'timeline',
              text: '时间轴',
              onClick: () =>
                Taro.navigateTo({ url: '/pages/timeline/index/index' }),
            },
          ]}
        />
      </SectionCard>
    </PageContainer>
  );
}
