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

/** The sizes below are taken from the Figma file. */
export const FigmaSizes: Story = {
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
    await document.fonts.ready;
    const badges = canvasElement.querySelectorAll("[data-slot=badge]");
    for (const [index, width] of [15, 22, 29, 34, 27, 35].entries()) {
      const box = badges[index]!.getBoundingClientRect();
      await expect(Math.abs(box.width - width)).toBeLessThanOrEqual(1.5);
      await expect(box.height).toBe(15);
    }
  },
};
