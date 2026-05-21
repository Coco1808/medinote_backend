import Taro from '@tarojs/taro';

/** 将 setState 推迟到首屏渲染完成之后，减少「Expected updated data but get first rendering data」 */
export function afterFirstPaint(fn: () => void) {
  Taro.nextTick(() => {
    setTimeout(fn, 0);
  });
}
