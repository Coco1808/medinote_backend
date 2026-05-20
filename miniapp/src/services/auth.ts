import { request } from '@/utils/request';
import type { UserInfo } from '@/types';

export const authApi = {
  wechatLogin(data: { code: string; nickName?: string; avatarUrl?: string }) {
    return request<{ accessToken: string; user: UserInfo }>({
      url: '/auth/wechat-login',
      method: 'POST',
      data,
      auth: false,
    });
  },

  bindPhone(phone: string) {
    return request<{ success: boolean }>({
      url: '/auth/bind-phone',
      method: 'POST',
      data: { phone },
    });
  },
};
