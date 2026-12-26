import type { Meta, StoryObj } from "@storybook/react-vite";

import { Skeleton } from ".";
import { Card, CardContent } from "../card";

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Text: Story = {};
export const Circle: Story = { args: { shape: "circle" } };
export const Block: Story = { args: { shape: "block" } };

export const LoadingCard: Story = {
  render: () => (
    <Card aria-busy className="w-55">
      <Skeleton shape="block" className="h-16 rounded-none" />
      <CardContent>
        <Skeleton className="w-3/4" />
        <Skeleton className="h-3.5 w-1/2" />
      </CardContent>
    </Card>
  ),
};
