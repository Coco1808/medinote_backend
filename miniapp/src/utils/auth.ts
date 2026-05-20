import Taro from '@tarojs/taro';
import { authApi } from '@/services/auth';
import { STORAGE_KEYS } from '@/constants';
import { useAppStore } from '@/store/app';

export async function ensureLogin(): Promise<boolean> {
  const token = Taro.getStorageSync(STORAGE_KEYS.TOKEN);
  if (token) return true;

  try {
    const { code } = await Taro.login();
    const res = await authApi.wechatLogin({ code });
    Taro.setStorageSync(STORAGE_KEYS.TOKEN, res.accessToken);
    Taro.setStorageSync(STORAGE_KEYS.USER, res.user);
    useAppStore.getState().setUser(res.user);
    return true;
  } catch (e) {
    console.error('login failed', e);
    Taro.showToast({ title: '登录失败', icon: 'none' });
    return false;
  }
}

export function formatDate(d: Date | string): string {
  const date = typeof d === 'string' ? new Date(d) : d;
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatTime(iso: string): string {
  const d = new Date(iso);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}
