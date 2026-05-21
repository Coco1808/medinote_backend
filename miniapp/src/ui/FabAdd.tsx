import { FixedView, Button } from '@taroify/core';
import Plus from '@taroify/icons/Plus';
import './FabAdd.scss';

interface Props {
  onClick: () => void;
}

export function FabAdd({ onClick }: Props) {
  return (
    <FixedView position="bottom" safeArea="bottom" className="ui-fab-wrap">
      <Button
        className="ui-fab"
        color="primary"
        shape="round"
        icon={<Plus />}
        onClick={onClick}
      />
    </FixedView>
  );
}
