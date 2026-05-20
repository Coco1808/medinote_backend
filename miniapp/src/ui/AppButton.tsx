import { Button, ButtonProps } from '@taroify/core';
import { ReactNode } from 'react';

type UiVariant = 'primary' | 'outline' | 'danger';

interface Props extends ButtonProps {
  children: ReactNode;
  uiVariant?: UiVariant;
}

export function AppButton({
  children,
  block = false,
  uiVariant = 'primary',
  color,
  hairline,
  ...rest
}: Props) {
  const resolvedColor =
    color ??
    (uiVariant === 'danger'
      ? 'danger'
      : uiVariant === 'outline'
        ? 'default'
        : 'primary');

  return (
    <Button
      color={resolvedColor}
      block={block}
      hairline={hairline ?? uiVariant === 'outline'}
      {...rest}
    >
      {children}
    </Button>
  );
}
