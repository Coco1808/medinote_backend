import Taro from '@tarojs/taro';
import { authApi } from '@/services/auth';
import { STORAGE_KEYS } from '@/constants';
import { useAppStore } from '@/store/app';

const WX_LOGIN_TIMEOUT_MS = 10000;

/** 从本地缓存恢复用户信息（不发起网络登录） */
export function restoreUserFromStorage(): boolean {
  const token = Taro.getStorageSync(STORAGE_KEYS.TOKEN);
  const user = Taro.getStorageSync(STORAGE_KEYS.USER);
  if (user) {
    useAppStore.getState().setUser(user);
  }
  return !!token;
}

let loginPromise: Promise<boolean> | null = null;

/**
 * 获取 wx.login code。开发者工具网络异常时会降级为本地 code（需后端 WECHAT_DEV_MOCK=true）。
 */
async function getWxLoginCode(): Promise<string> {
  try {
    const res = await Promise.race([
      Taro.login(),
      new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error('wx.login timeout')), WX_LOGIN_TIMEOUT_MS);
      }),
    ]);
    if (res?.code) return res.code;
  } catch (e) {
    console.warn('[auth] Taro.login failed, use dev fallback code', e);
  }
  return `dev_local_${Date.now()}`;
}

/**
 * 确保已登录：有 token 直接成功；否则走微信 code 登录。
 * @param options.silent 为 true 时不弹出「登录失败」toast（用于 Tab 自动恢复）
 */
export async function ensureLogin(options?: { silent?: boolean }): Promise<boolean> {
  if (Taro.getStorageSync(STORAGE_KEYS.TOKEN)) {
    restoreUserFromStorage();
    return true;
  }

  if (loginPromise) return loginPromise;

  loginPromise = (async () => {
    try {
      const code = await getWxLoginCode();
      const res = await authApi.wechatLogin({ code });
      Taro.setStorageSync(STORAGE_KEYS.TOKEN, res.accessToken);
      Taro.setStorageSync(STORAGE_KEYS.USER, res.user);
      useAppStore.getState().setUser(res.user);
      return true;
    } catch (e) {
      console.error('login failed', e);
      if (!options?.silent) {
        const msg =
          e instanceof Error && e.message && e.message !== '未授权'
            ? e.message
            : '登录失败：请启动后端并设置 WECHAT_DEV_MOCK=true';
        Taro.showToast({ title: msg.slice(0, 40), icon: 'none' });
      }
      return false;
    } finally {
      loginPromise = null;
    }
  })();

  return loginPromise;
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
