import { PropsWithChildren } from 'react';
import { useLaunch } from '@tarojs/taro';
import { ConfigProvider } from '@taroify/core';
import '@taroify/core/index.scss';
import '@taroify/icons/index.scss';
import { ensureLogin } from '@/utils/auth';
import { useAppStore } from '@/store/app';
import './styles/theme.scss';
import './app.scss';

function App({ children }: PropsWithChildren) {
  useLaunch(async () => {
    const ok = await ensureLogin();
    if (ok) {
      await useAppStore.getState().hydrate();
    }
  });

  return (
    <ConfigProvider theme={{ primaryColor: '#0d9488' }}>
      {children}
    </ConfigProvider>
  );
}

export default App;
