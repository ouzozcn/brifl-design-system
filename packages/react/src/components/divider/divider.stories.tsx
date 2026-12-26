import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Divider } from ".";

const meta = {
  title: "Components/Divider",
  component: Divider,
  decorators: [
    (Story) => (
      <div className="w-80 font-brifl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

/** New in code: Figma has no Divider page. The line is the border gray used across the file. */
export const Horizontal: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("separator").getBoundingClientRect().height).toBe(1);
  },
};

export const Vertical: Story = {
  render: () => (
    <div className="flex h-6 items-center gap-4">
      Draft
      <Divider orientation="vertical" />5 responses
    </div>
  ),
};

export const WithLabel: Story = { args: { label: "or" } };
