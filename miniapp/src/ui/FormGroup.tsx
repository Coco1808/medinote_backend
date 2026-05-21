import { View } from '@tarojs/components';
import { ReactNode } from 'react';
import './FormGroup.scss';

interface Props {
  children: ReactNode;
  inset?: boolean;
  className?: string;
}

/** 表单区块容器（避免 Cell.Group 内嵌 Popup 导致渲染层 setData 错乱） */
export function FormGroup({ children, inset = true, className = '' }: Props) {
  return (
    <View
      className={`ui-form-group ${inset ? 'ui-form-group--inset' : ''} ${className}`.trim()}
    >
      {children}
    </View>
  );
}
