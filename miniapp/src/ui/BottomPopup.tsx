import { ReactNode } from 'react';
import { Popup } from '@taroify/core';

interface Props {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  placement?: 'bottom' | 'center' | 'top';
}

/** 底部弹层：始终挂载，用 open 控制（避免小程序条件挂载不显示） */
export function BottomPopup({
  open,
  onClose,
  children,
  placement = 'bottom',
}: Props) {
  return (
    <Popup
      open={open}
      rounded
      placement={placement}
      lock
      onClose={onClose}
    >
      {children}
    </Popup>
  );
}
