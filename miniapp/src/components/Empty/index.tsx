import { View, Text } from '@tarojs/components';

interface Props {
  text?: string;
}

export default function Empty({ text = '暂无数据' }: Props) {
  return (
    <View className="empty">
      <Text>{text}</Text>
    </View>
  );
}
