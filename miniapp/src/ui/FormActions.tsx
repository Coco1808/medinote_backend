import { View } from '@tarojs/components';
import { FixedView } from '@taroify/core';
import { AppButton } from './AppButton';
import './FormActions.scss';

interface Props {
  submitText?: string;
  onSubmit: () => void;
  onDelete?: () => void;
  loading?: boolean;
}

export function FormActions({
  submitText = '保存',
  onSubmit,
  onDelete,
  loading,
}: Props) {
  return (
    <FixedView position="bottom" safeArea="bottom" className="ui-form-actions">
      <View className="ui-form-actions__inner">
        <AppButton block color="primary" loading={loading} onClick={onSubmit}>
          {submitText}
        </AppButton>
        {onDelete && (
          <AppButton
            block
            uiVariant="danger"
            hairline
            style={{ marginTop: 16 }}
            onClick={onDelete}
          >
            删除
          </AppButton>
        )}
      </View>
    </FixedView>
  );
}
