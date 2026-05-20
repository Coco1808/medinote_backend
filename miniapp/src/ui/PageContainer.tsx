import { View } from '@tarojs/components';
import { ReactNode } from 'react';
import './PageContainer.scss';

interface Props {
  children: ReactNode;
  className?: string;
  withFab?: boolean;
}

export function PageContainer({ children, className = '', withFab }: Props) {
  return (
    <View className={`ui-page ${withFab ? 'ui-page--fab' : ''} ${className}`}>
      {children}
    </View>
  );
}
