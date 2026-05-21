import { useState } from 'react';
import { View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { Cell, Switch, Dialog, NoticeBar } from '@taroify/core';
import {
  PageContainer,
  PatientPicker,
  SectionCard,
  EmptyState,
  AppButton,
} from '@/ui';
import { useAppStore } from '@/store/app';
import { familyApi } from '@/services/family';
import type { FamilyRelation } from '@/types';
import { showSuccess, showFail } from '@/utils/toast';
import './index.scss';

export default function FamilyPage() {
  const currentPatient = useAppStore((s) => s.currentPatient);
  const isOwner = useAppStore((s) => s.isOwner);
  const [myFamily, setMyFamily] = useState<FamilyRelation[]>([]);
  const [joined, setJoined] = useState<FamilyRelation[]>([]);
  const [inviteCode, setInviteCode] = useState('');

  const load = async () => {
    try {
      const res = await familyApi.relations();
      const pid = currentPatient?.id;
      setMyFamily(
        pid
          ? res.myPatientsFamily.filter((r) => r.patientId === pid)
          : res.myPatientsFamily,
      );
      setJoined(res.joinedAsFamily);
    } catch {
      setMyFamily([]);
      setJoined([]);
    }
  };

  useDidShow(() => {
    load();
  });

  const invite = async () => {
    if (!currentPatient) {
      showFail('请先选择患者');
      return;
    }
    try {
      const res = await familyApi.createInvitation(currentPatient.id);
      setInviteCode(res.inviteCode);
      await Taro.setClipboardData({ data: res.inviteCode });
      showSuccess('邀请码已复制，24小时内有效');
    } catch (e: unknown) {
      showFail(e instanceof Error ? e.message : '邀请失败');
    }
  };

  const toggleSync = async (
    relation: FamilyRelation,
    field: 'canSyncMedication' | 'canSyncCheckup',
    value: boolean,
  ) => {
    await familyApi.updatePermission(relation.id, {
      [field]: value ? 1 : 0,
    });
    load();
  };

  const remove = (id: string) => {
    Dialog.confirm({
      title: '移除家人',
      message: '确定移除该家人？',
      onConfirm: async () => {
        await familyApi.removeRelation(id);
        showSuccess('已移除');
        load();
      },
    });
  };

  return (
    <PageContainer>
      <PatientPicker />

      {isOwner && currentPatient && (
        <SectionCard title="邀请家人">
          <NoticeBar color="primary">
            分享邀请码给家人，接受后需您确认（24 小时有效）
          </NoticeBar>
          <AppButton block color="primary" style={{ margin: '20px 28px' }} onClick={invite}>
            生成邀请码
          </AppButton>
          {inviteCode && (
            <Cell.Group inset>
              <Cell title="邀请码">
                <View className="family-invite-code">{inviteCode}</View>
              </Cell>
            </Cell.Group>
          )}
        </SectionCard>
      )}

      <SectionCard title="已关联家人">
        {myFamily.length === 0 ? (
          <EmptyState description="暂无家人" />
        ) : (
          myFamily.map((r) => (
            <Cell.Group inset key={r.id} className="family-member-group">
              <Cell
                title={`家人 · ${r.relationLabel || r.familyUserId.slice(-6)}`}
              />
              {isOwner && (
                <>
                  <Cell title="用药提醒同步">
                    <Switch
                      checked={r.canSyncMedication === 1}
                      onChange={(v) => toggleSync(r, 'canSyncMedication', v)}
                    />
                  </Cell>
                  <Cell title="检查提醒同步">
                    <Switch
                      checked={r.canSyncCheckup === 1}
                      onChange={(v) => toggleSync(r, 'canSyncCheckup', v)}
                    />
                  </Cell>
                  <Cell>
                    <AppButton
                      uiVariant="danger"
                      size="small"
                      hairline
                      block
                      onClick={() => remove(r.id)}
                    >
                      移除家人
                    </AppButton>
                  </Cell>
                </>
              )}
            </Cell.Group>
          ))
        )}
      </SectionCard>

      <SectionCard title="我加入的家庭">
        {joined.length === 0 ? (
          <EmptyState description="尚未加入他人家庭" />
        ) : (
          <Cell.Group inset>
            {joined.map((r) => (
              <Cell
                key={r.id}
                title={`患者档案 #${r.patientId.slice(-6)}`}
                brief="点击查看（只读）"
                isLink
                clickable
                onClick={() => {
                  useAppStore.getState().setCurrentPatient(r.patientId);
                  Taro.switchTab({ url: '/pages/patient/index/index' });
                }}
              />
            ))}
          </Cell.Group>
        )}
      </SectionCard>
    </PageContainer>
  );
}
