import type { Meta, StoryObj } from "@storybook/react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./tabs";

const meta = {
  title: "Molecules/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Навигация по разделам страницы. Линия отмечает открытый раздел. Для выбора режима используйте Segmented Control.",
      },
    },
  },
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList aria-label="Проект">
        <TabsTrigger value="overview">Обзор</TabsTrigger>
        <TabsTrigger value="deploys">Деплои</TabsTrigger>
        <TabsTrigger value="settings">Настройки</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="text-sm text-muted-foreground">
        Обзор проекта.
      </TabsContent>
      <TabsContent value="deploys" className="text-sm text-muted-foreground">
        Список деплоев.
      </TabsContent>
      <TabsContent value="settings" className="text-sm text-muted-foreground">
        Настройки проекта.
      </TabsContent>
    </Tabs>
  ),
};

export const Runners: Story = {
  name: "CI-раннеры",
  render: () => (
    <Tabs defaultValue="runs">
      <TabsList aria-label="CI-раннеры">
        <TabsTrigger value="runs">Запуски</TabsTrigger>
        <TabsTrigger value="connections">Подключения</TabsTrigger>
        <TabsTrigger value="usage" disabled>
          Расходы
        </TabsTrigger>
        <TabsTrigger value="settings">Настройки</TabsTrigger>
      </TabsList>
      <TabsContent value="runs">Запусков пока нет</TabsContent>
      <TabsContent value="connections">
        Не удалось загрузить подключения
      </TabsContent>
      <TabsContent value="settings">Настройки команды</TabsContent>
    </Tabs>
  ),
};
