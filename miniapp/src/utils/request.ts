import Taro from '@tarojs/taro';
import { STORAGE_KEYS } from '@/constants';

const BASE_URL =
  (typeof process !== 'undefined' && process.env.TARO_APP_API) ||
  'http://localhost:3000/api/v1';

interface RequestOptions {
  url: string;
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  data?: Record<string, unknown>;
  auth?: boolean;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
  ) {
    super(message);
  }
}

export async function request<T>(options: RequestOptions): Promise<T> {
  const { url, method = 'GET', data, auth = true } = options;
  const header: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (auth) {
    const token = Taro.getStorageSync(STORAGE_KEYS.TOKEN);
    if (token) header.Authorization = `Bearer ${token}`;
  }

  const res = await Taro.request({
    url: `${BASE_URL}${url}`,
    method,
    data,
    header,
  });

  if (res.statusCode === 401) {
    Taro.removeStorageSync(STORAGE_KEYS.TOKEN);
    Taro.removeStorageSync(STORAGE_KEYS.USER);
    Taro.showToast({ title: '请重新登录', icon: 'none' });
    setTimeout(() => {
      Taro.reLaunch({ url: '/pages/profile/index/index' });
    }, 500);
    throw new ApiError('未授权', 401);
  }

  if (res.statusCode >= 400) {
    const msg =
      (res.data as { message?: string | string[] })?.message ||
      '请求失败';
    const text = Array.isArray(msg) ? msg[0] : msg;
    throw new ApiError(String(text), res.statusCode);
  }

  return res.data as T;
}
