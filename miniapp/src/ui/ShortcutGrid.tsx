import type { ReactNode } from 'react';
import { Grid } from '@taroify/core';
import RecordsOutlined from '@taroify/icons/RecordsOutlined';
import NotesOutlined from '@taroify/icons/NotesOutlined';
import CalendarOutlined from '@taroify/icons/CalendarOutlined';
import BulbOutlined from '@taroify/icons/BulbOutlined';
import './ShortcutGrid.scss';

export interface ShortcutItem {
  key: string;
  text: string;
  icon: ReactNode;
  onClick: () => void;
}

const DEFAULT_ICONS = [
  RecordsOutlined,
  NotesOutlined,
  CalendarOutlined,
  BulbOutlined,
];

interface Props {
  items: Omit<ShortcutItem, 'icon'>[];
}

export function ShortcutGrid({ items }: Props) {
  return (
    <Grid columns={4} bordered={false} className="ui-shortcut-grid">
      {items.map((item, i) => {
        const Icon = DEFAULT_ICONS[i % DEFAULT_ICONS.length];
        return (
          <Grid.Item
            key={item.key}
            icon={<Icon size={28} color="#0d9488" />}
            text={item.text}
            onClick={item.onClick}
          />
        );
      })}
    </Grid>
  );
}
