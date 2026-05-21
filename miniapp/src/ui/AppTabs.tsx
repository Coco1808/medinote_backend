import { View } from '@tarojs/components';
import './AppTabs.scss';

export interface TabItem<T extends string> {
  key: T;
  title: string;
}

interface Props<T extends string> {
  items: TabItem<T>[];
  active: T;
  onChange: (key: T) => void;
}

/** 自定义 Tab 栏（避免 Taroify Tabs 在小程序上与外部列表联动导致反复 onChange/刷新） */
export function AppTabs<T extends string>({ items, active, onChange }: Props<T>) {
  return (
    <View className="ui-tabs">
      {items.map((item) => (
        <View
          key={item.key}
          className={
            active === item.key ? 'ui-tabs__item ui-tabs__item--active' : 'ui-tabs__item'
          }
          onClick={() => {
            if (item.key !== active) onChange(item.key);
          }}
        >
          {item.title}
        </View>
      ))}
    </View>
  );
}
