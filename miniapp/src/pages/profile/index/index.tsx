import { View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { Cell, Avatar, Dialog } from '@taroify/core';
import UserOutlined from '@taroify/icons/UserOutlined';
import FriendsOutlined from '@taroify/icons/FriendsOutlined';
import PhoneOutlined from '@taroify/icons/PhoneOutlined';
import InfoOutlined from '@taroify/icons/InfoOutlined';
import {
  PageContainer,
  SectionCard,
  AppButton,
} from '@/ui';
import { useAppStore } from '@/store/app';
import { ensureLogin, restoreUserFromStorage } from '@/utils/auth';
import { STORAGE_KEYS } from '@/constants';
import { showSuccess } from '@/utils/toast';
import './index.scss';

export default function ProfilePage() {
  const user = useAppStore((s) => s.user);
  const patients = useAppStore((s) => s.patients);
  const setUser = useAppStore((s) => s.setUser);
  const loadPatients = useAppStore((s) => s.loadPatients);

  useDidShow(() => {
    restoreUserFromStorage();
    const token = Taro.getStorageSync(STORAGE_KEYS.TOKEN);
    if (!token) return;
    void loadPatients().catch(() => {});
  });

  const login = async () => {
    const ok = await ensureLogin();
    if (ok) {
      try {
        await loadPatients();
        showSuccess('登录成功');
      } catch {
        showSuccess('登录成功');
      }
    }
  };

  const logout = () => {
    Dialog.confirm({
      title: '退出登录',
      message: '确定退出当前账号？',
      onConfirm: () => {
        Taro.removeStorageSync(STORAGE_KEYS.TOKEN);
        Taro.removeStorageSync(STORAGE_KEYS.USER);
        Taro.removeStorageSync(STORAGE_KEYS.PATIENT_ID);
        setUser(null);
        useAppStore.setState({
          patients: [],
          currentPatient: null,
          currentPatientId: null,
        });
        showSuccess('已退出');
      },
    });
  };

  return (
    <PageContainer>
      <View className="profile-hero">
        <Avatar size="large" className="profile-avatar">
          {user?.nickName?.[0] || '我'}
        </Avatar>
        <View className="profile-name">{user?.nickName || '未登录'}</View>
        {user?.phone && <View className="profile-phone">{user.phone}</View>}
        {!user && (
          <AppButton color="primary" block className="profile-login-btn" onClick={login}>
            微信登录
          </AppButton>
        )}
      </View>

      <SectionCard title="我的档案">
        <Cell.Group inset>
          <Cell icon={<UserOutlined />} title="患者档案数" value={`${patients.length} 个`} />
          <Cell
            icon={<FriendsOutlined />}
            title="新建患者档案"
            isLink
            clickable
            onClick={() => Taro.navigateTo({ url: '/pages/patient/edit/index' })}
          />
        </Cell.Group>
      </SectionCard>

      <SectionCard title="更多">
        <Cell.Group inset>
          <Cell
            icon={<FriendsOutlined />}
            title="输入邀请码"
            isLink
            clickable
            onClick={() => Taro.navigateTo({ url: '/pages/family/accept/index' })}
          />
          <Cell icon={<PhoneOutlined />} title="绑定手机号" isLink clickable />
          <Cell icon={<InfoOutlined />} title="关于 MediNote" value="v1.0" />
        </Cell.Group>
      </SectionCard>

      {user && (
        <AppButton block uiVariant="danger" hairline style={{ marginTop: 32 }} onClick={logout}>
          退出登录
        </AppButton>
      )}
    </PageContainer>
  );
}
