import { useState } from 'react';
import { Cell } from '@taroify/core';
import Taro, { useRouter } from '@tarojs/taro';
import {
  PageContainer,
  SectionCard,
  FormGroup,
  FormInputField,
  AppButton,
} from '@/ui';
import { familyApi } from '@/services/family';
import { ensureLogin } from '@/utils/auth';
import { showSuccess, showFail } from '@/utils/toast';

export default function FamilyAcceptPage() {
  const router = useRouter();
  const [code, setCode] = useState(router.params.code || '');
  const [invitationId, setInvitationId] = useState('');

  const accept = async () => {
    if (!code.trim()) {
      showFail('请输入邀请码');
      return;
    }
    await ensureLogin();
    try {
      const res = await familyApi.acceptInvitation(code.trim());
      setInvitationId(res.invitationId);
      showSuccess('已提交，请等待患者确认');
    } catch (e: unknown) {
      showFail(e instanceof Error ? e.message : '接受失败');
    }
  };

  return (
    <PageContainer>
      <SectionCard title="加入家庭共享">
        <FormGroup>
          <FormInputField
            label="邀请码"
            value={code}
            placeholder="请输入邀请码"
            onChange={setCode}
          />
        </FormGroup>
        <AppButton block color="primary" style={{ margin: '24px 28px' }} onClick={accept}>
          接受邀请
        </AppButton>
        {invitationId && (
          <Cell title="状态" brief={`等待确认 · 编号 ${invitationId}`} />
        )}
      </SectionCard>
    </PageContainer>
  );
}
