import { useState } from "react";
import { Activity, BarChart3 } from "lucide-react";
import { Segmented, SegmentedItem } from "./segmented";
import type { Meta, StoryObj } from "@storybook/react";
import {
  SegmentedControl,
  SegmentedList,
  SegmentedTrigger,
  SegmentedContent,
} from "./segmented";

const meta = {
  title: "Molecules/Segmented Control",
  component: SegmentedControl,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Один режим или параметр в текущем разделе. Для навигации между разделами используйте Tabs.",
      },
    },
  },
} satisfies Meta<typeof SegmentedControl>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  render: () => (
    <SegmentedControl defaultValue="day">
      <SegmentedList aria-label="Группировка по времени">
        <SegmentedTrigger value="day">Дни</SegmentedTrigger>
        <SegmentedTrigger value="week">Недели</SegmentedTrigger>
        <SegmentedTrigger value="month">Месяцы</SegmentedTrigger>
      </SegmentedList>
    </SegmentedControl>
  ),
};
export const WithContent: Story = {
  name: "С содержимым и недоступным пунктом",
  render: () => (
    <SegmentedControl defaultValue="public">
      <SegmentedList aria-label="Доступ">
        <SegmentedTrigger value="public">Публичная</SegmentedTrigger>
        <SegmentedTrigger value="key">По ключу</SegmentedTrigger>
        <SegmentedTrigger value="private" disabled>
          Закрытая
        </SegmentedTrigger>
      </SegmentedList>
      <SegmentedContent value="public">Вызов по адресу</SegmentedContent>
      <SegmentedContent value="key">Требуется ключ</SegmentedContent>
    </SegmentedControl>
  ),
};

function ChartMode() {
  const [bars, setBars] = useState(false);
  return (
    <Segmented role="group" aria-label="Вид графика">
      <SegmentedItem
        active={!bars}
        aria-label="Линия"
        onClick={() => setBars(false)}
      >
        <Activity className="size-4" />
      </SegmentedItem>
      <SegmentedItem
        active={bars}
        aria-label="Столбцы"
        onClick={() => setBars(true)}
      >
        <BarChart3 className="size-4" />
      </SegmentedItem>
    </Segmented>
  );
}

export const WithIcons: Story = {
  name: "С иконками",
  render: () => <ChartMode />,
};

export const Results: Story = {
  name: "Пустой результат и ошибка",
  render: () => (
    <SegmentedControl defaultValue="stdout">
      <SegmentedList aria-label="Вывод кода">
        <SegmentedTrigger value="stdout">Сообщения</SegmentedTrigger>
        <SegmentedTrigger value="stderr">Ошибки</SegmentedTrigger>
      </SegmentedList>
      <SegmentedContent value="stdout">Пока нет сообщений</SegmentedContent>
      <SegmentedContent value="stderr">
        <span role="alert">Не удалось загрузить журнал</span>
      </SegmentedContent>
    </SegmentedControl>
  ),
};
