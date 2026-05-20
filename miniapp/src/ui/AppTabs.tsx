import { Tabs } from '@taroify/core';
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

export function AppTabs<T extends string>({ items, active, onChange }: Props<T>) {
  const index = items.findIndex((t) => t.key === active);
  return (
    <Tabs
      className="ui-tabs"
      value={index >= 0 ? index : 0}
      onChange={(i) => onChange(items[i as number].key)}
      color="primary"
      animated
      swipeable
    >
      {items.map((tab) => (
        <Tabs.TabPane key={tab.key} title={tab.title} />
      ))}
    </Tabs>
  );
}
