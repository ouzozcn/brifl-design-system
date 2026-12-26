import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Spinner } from ".";

const meta = { title: "Components/Spinner", component: Spinner } satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const spinner = canvas.getByRole("status", { name: "Loading" });
    await expect(spinner.getBoundingClientRect().width).toBe(40);
  },
};

export const Small: Story = {
  args: { size: "sm" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status").getBoundingClientRect().width).toBe(28);
  },
};

/** The spinner takes the text color. */
export const OnDark: Story = {
  args: { className: "text-white" },
  decorators: [
    (Story) => (
      <div className="flex rounded-md bg-brifl-secondary-7 p-8">
        <Story />
      </div>
    ),
  ],
};
