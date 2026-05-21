import Taro from '@tarojs/taro';
import { STORAGE_KEYS } from '@/constants';
import { useAppStore } from '@/store/app';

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

let handling401 = false;

function clearAuthSession() {
  Taro.removeStorageSync(STORAGE_KEYS.TOKEN);
  Taro.removeStorageSync(STORAGE_KEYS.USER);
  Taro.removeStorageSync(STORAGE_KEYS.PATIENT_ID);
  useAppStore.setState({
    user: null,
    patients: [],
    currentPatient: null,
    currentPatientId: null,
  });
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

  const parseMessage = () => {
    const msg =
      (res.data as { message?: string | string[] })?.message || '请求失败';
    return Array.isArray(msg) ? msg[0] : String(msg);
  };

  if (res.statusCode === 401 && auth) {
    clearAuthSession();
    if (!handling401) {
      handling401 = true;
      Taro.showToast({ title: '登录已过期，请重新登录', icon: 'none' });
      setTimeout(() => {
        handling401 = false;
      }, 2000);
    }
    throw new ApiError(parseMessage(), 401);
  }

  if (res.statusCode >= 400) {
    throw new ApiError(parseMessage(), res.statusCode);
  }

  return res.data as T;
}
