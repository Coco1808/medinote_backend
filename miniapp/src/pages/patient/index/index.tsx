import { useState, useEffect, useCallback, useRef } from 'react';
import { View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { Loading, Flex } from '@taroify/core';
import {
  PageContainer,
  PatientPicker,
  PatientInfoCard,
  AppTabs,
  RecordList,
  EmptyState,
  FabAdd,
  AppButton,
} from '@/ui';
import { useAppStore } from '@/store/app';
import { medicalApi } from '@/services/medical';
import { medicationApi } from '@/services/medication';
import { checkupApi } from '@/services/checkup';
import { doctorOrderApi } from '@/services/doctorOrder';
import { ensureLogin, restoreUserFromStorage } from '@/utils/auth';
import type { PatientTab } from '@/types';

const TABS = [
  { key: 'records' as PatientTab, title: '就诊' },
  { key: 'medications' as PatientTab, title: '用药' },
  { key: 'checkups' as PatientTab, title: '检查' },
  { key: 'orders' as PatientTab, title: '医嘱' },
];

const FORM_PATHS: Record<PatientTab, string> = {
  records: '/pages/medical-record/form/index',
  medications: '/pages/medication/form/index',
  checkups: '/pages/checkup/form/index',
  orders: '/pages/doctor-order/form/index',
};

export default function PatientIndexPage() {
  const currentPatient = useAppStore((s) => s.currentPatient);
  const isOwner = useAppStore((s) => s.isOwner);
  const patients = useAppStore((s) => s.patients);
  const loadPatients = useAppStore((s) => s.loadPatients);
  const [tab, setTab] = useState<PatientTab>('records');
  const [loading, setLoading] = useState(false);
  const [listItems, setListItems] = useState<
    import('@/ui/RecordList').RecordItem[]
  >([]);

  const loadSeq = useRef(0);

  const loadTab = useCallback(async () => {
    if (!currentPatient) {
      setListItems([]);
      setLoading(false);
      return;
    }

    const seq = ++loadSeq.current;
    setLoading(true);
    const pid = currentPatient.id;
    const isOwnerLocal = isOwner;

    try {
      if (tab === 'records') {
        const records = await medicalApi.list(pid);
        if (seq !== loadSeq.current) return;
        setListItems(
          records.map((r) => ({
            id: r.id,
            title: r.visitDate,
            desc: [r.hospital, r.department, r.diagnosis]
              .filter(Boolean)
              .join(' · '),
            onClick: isOwnerLocal
              ? () =>
                  Taro.navigateTo({
                    url: `${FORM_PATHS.records}?id=${r.id}`,
                  })
              : undefined,
          })),
        );
      } else if (tab === 'medications') {
        const res = await medicationApi.list(pid, false);
        if (seq !== loadSeq.current) return;
        setListItems(
          res.items.map((m) => ({
            id: m.id,
            title: m.name,
            desc: `${m.dosage || ''} · ${m.frequency || ''} · ${m.startDate}~${m.endDate || '长期'}`,
            onClick: isOwnerLocal
              ? () =>
                  Taro.navigateTo({
                    url: `${FORM_PATHS.medications}?id=${m.id}`,
                  })
              : undefined,
          })),
        );
      } else if (tab === 'checkups') {
        const res = await checkupApi.list(pid);
        if (seq !== loadSeq.current) return;
        setListItems(
          res.items.map((c) => ({
            id: c.id,
            title: c.itemName,
            desc: `${c.scheduledDate} · ${c.institution || ''}`,
            tag: c.status ? '已完成' : '待检查',
            tagColor: c.status ? 'success' : 'warning',
            onClick: isOwnerLocal
              ? () =>
                  Taro.navigateTo({
                    url: `${FORM_PATHS.checkups}?id=${c.id}`,
                  })
              : undefined,
          })),
        );
      } else {
        const res = await doctorOrderApi.list(pid);
        if (seq !== loadSeq.current) return;
        setListItems(
          res.items.map((o) => ({
            id: o.id,
            title: `${o.isStarred ? '★ ' : ''}${o.category || '嘱咐'}`,
            desc: o.content,
            onClick: isOwnerLocal
              ? () =>
                  Taro.navigateTo({
                    url: `${FORM_PATHS.orders}?id=${o.id}`,
                  })
              : undefined,
          })),
        );
      }
    } catch (e) {
      if (seq !== loadSeq.current) return;
      console.error(e);
      setListItems([]);
    } finally {
      if (seq === loadSeq.current) setLoading(false);
    }
  }, [tab, currentPatient, isOwner]);

  useDidShow(() => {
    restoreUserFromStorage();
    void (async () => {
      const ok = await ensureLogin({ silent: true });
      if (ok) await loadPatients();
    })();
  });

  useEffect(() => {
    void loadTab();
  }, [loadTab]);

  const emptyMap: Record<PatientTab, string> = {
    records: '暂无就诊记录',
    medications: '暂无用药方案',
    checkups: '暂无检查计划',
    orders: '暂无医生嘱咐',
  };

  const showEmptyPatients = !currentPatient && patients.length === 0;

  return (
    <PageContainer withFab={isOwner && !!currentPatient}>
      {showEmptyPatients ? (
        <>
          <EmptyState description="还没有患者档案" />
          {isOwner && (
            <AppButton
              block
              color="primary"
              style={{ marginTop: 24 }}
              onClick={() =>
                Taro.navigateTo({ url: '/pages/patient/edit/index' })
              }
            >
              创建我的档案
            </AppButton>
          )}
        </>
      ) : (
        <>
          <PatientPicker />
          {currentPatient && (
            <PatientInfoCard patient={currentPatient} readonly={!isOwner} />
          )}
          <AppTabs items={TABS} active={tab} onChange={setTab} />
          {loading && listItems.length === 0 ? (
            <Flex align="center" justify="center" style={{ padding: 48 }}>
              <Loading>加载中...</Loading>
            </Flex>
          ) : listItems.length === 0 ? (
            <EmptyState description={emptyMap[tab]} />
          ) : (
            <>
              {loading && (
                <View style={{ textAlign: 'center', padding: '8px 0', color: '#94a3b8', fontSize: '24px' }}>
                  刷新中...
                </View>
              )}
              <RecordList items={listItems} />
            </>
          )}
          {isOwner && currentPatient && (
            <FabAdd
              onClick={() => Taro.navigateTo({ url: FORM_PATHS[tab] })}
            />
          )}
        </>
      )}
    </PageContainer>
  );
}
