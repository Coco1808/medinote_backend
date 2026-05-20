import { Toast } from '@taroify/core';

export function showToast(
  message: string,
  type: 'success' | 'fail' | 'loading' | 'text' = 'text',
) {
  Toast.open({ message, type: type === 'text' ? undefined : type });
}

export function showSuccess(message: string) {
  showToast(message, 'success');
}

export function showFail(message: string) {
  showToast(message, 'fail');
}

export function showLoading(message = '加载中...') {
  showToast(message, 'loading');
}

export function hideToast() {
  Toast.close();
}
