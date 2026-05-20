import { Cell, Tag } from '@taroify/core';

export interface RecordItem {
  id: string;
  title: string;
  desc?: string;
  tag?: string;
  tagColor?: 'primary' | 'success' | 'warning' | 'danger' | 'default';
  onClick?: () => void;
}

interface Props {
  items: RecordItem[];
  emptyText?: string;
}

export function RecordList({ items, emptyText }: Props) {
  if (items.length === 0) {
    return emptyText ? (
      <Cell>
        <Cell.Value className="ui-record-empty">{emptyText}</Cell.Value>
      </Cell>
    ) : null;
  }

  return (
    <Cell.Group inset>
      {items.map((item) => (
        <Cell
          key={item.id}
          title={item.title}
          brief={item.desc}
          clickable={!!item.onClick}
          isLink={!!item.onClick}
          onClick={item.onClick}
        >
          {item.tag && (
            <Cell.Value>
              <Tag color={item.tagColor || 'primary'} variant="outlined">
                {item.tag}
              </Tag>
            </Cell.Value>
          )}
        </Cell>
      ))}
    </Cell.Group>
  );
}
