import type { Meta, StoryObj } from "@storybook/react-vite";

import { Empty } from ".";
import { Button } from "../button";

const meta = {
  title: "Components/Empty",
  component: Empty,
} satisfies Meta<typeof Empty>;

export default meta;
type Story = StoryObj;

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-14">
      <Empty>There is no data to show</Empty>
      <Empty variant="no-access">You do not have access to this form</Empty>
      <Empty variant="no-access" action={<Button size="sm">Request access</Button>}>
        You do not have access to this form
      </Empty>
      <Empty variant="missing">Some parts are missing</Empty>
    </div>
  ),
};
