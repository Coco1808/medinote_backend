import { View } from '@tarojs/components';
import { ReactNode } from 'react';
import './SectionCard.scss';

interface Props {
  title?: string;
  extra?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function SectionCard({ title, extra, children, className = '' }: Props) {
  return (
    <View className={`ui-section ${className}`}>
      {(title || extra) && (
        <View className="ui-section__header">
          {title && <View className="ui-section__title">{title}</View>}
          {extra}
        </View>
      )}
      <View className="ui-section__body">{children}</View>
    </View>
  );
}
