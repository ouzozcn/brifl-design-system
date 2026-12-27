import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Badge } from ".";

const meta = {
  title: "Components/Badge",
  component: Badge,
  args: { count: 5 },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Primary: Story = { args: { variant: "primary", count: 34 } };
export const Important: Story = { args: { variant: "important", count: 457 } };
export const Added: Story = { args: { variant: "added", count: 211 } };
export const Removed: Story = { args: { variant: "removed", count: 45 } };

export const MaxValue: Story = {
  args: { variant: "added", count: 1200 },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("999+")).toBeVisible();
  },
};

/** Every badge is 20 px high, and at least as wide. */
export const Sizes: Story = {
  tags: ["!autodocs", "!dev"],
  render: () => (
    <div className="flex flex-col items-start gap-2">
      <Badge count={5} />
      <Badge variant="primary" count={34} />
      <Badge variant="important" count={457} />
      <Badge variant="added" count={211} />
      <Badge variant="removed" count={45} />
      <Badge variant="added" count={1200} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const badge of canvasElement.querySelectorAll("[data-slot=badge]")) {
      const { width, height } = badge.getBoundingClientRect();
      await expect(height).toBe(20);
      await expect(width).toBeGreaterThanOrEqual(20);
    }
  },
};
