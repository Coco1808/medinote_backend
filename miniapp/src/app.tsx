import { PropsWithChildren } from 'react';
import { useLaunch } from '@tarojs/taro';
import { ConfigProvider } from '@taroify/core';
import '@taroify/core/index.scss';
import '@taroify/icons/index.scss';
import { restoreUserFromStorage } from '@/utils/auth';
import './styles/theme.scss';
import './app.scss';

function App({ children }: PropsWithChildren) {
  useLaunch(() => {
    // 仅恢复本地登录态，不在启动时调用 wx.login（避免开发者工具 secinfo/timeout 报错）
    restoreUserFromStorage();
  });

  return (
    <ConfigProvider theme={{ primaryColor: '#0d9488' }}>
      {children}
    </ConfigProvider>
  );
}

export default App;
