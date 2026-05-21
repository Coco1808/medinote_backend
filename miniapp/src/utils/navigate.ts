import Taro from '@tarojs/taro';

/** 安全返回，避免页面栈为空时 navigateBack 触发 routeDone 报错 */
export function safeNavigateBack(fallbackTab = '/pages/index/index') {
  const stack = Taro.getCurrentPages();
  if (stack.length > 1) {
    void Taro.navigateBack();
    return;
  }
  void Taro.switchTab({ url: fallbackTab });
}

/** 延迟返回（保存成功后），合并多次点击 */
let backTimer: ReturnType<typeof setTimeout> | null = null;

export function navigateBackAfterSave(delayMs = 500) {
  if (backTimer) clearTimeout(backTimer);
  backTimer = setTimeout(() => {
    backTimer = null;
    safeNavigateBack();
  }, delayMs);
}
