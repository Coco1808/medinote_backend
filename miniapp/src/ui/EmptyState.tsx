import { Empty } from '@taroify/core';

interface Props {
  description?: string;
}

export function EmptyState({ description = '暂无数据' }: Props) {
  return (
    <Empty>
      <Empty.Image />
      <Empty.Description>{description}</Empty.Description>
    </Empty>
  );
}
