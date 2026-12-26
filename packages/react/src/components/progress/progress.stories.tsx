import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Progress, ProgressCircle } from ".";

const meta = {
  title: "Components/Progress",
  component: Progress,
  subcomponents: { ProgressCircle },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj;

export const Linear: Story = {
  render: () => (
    <div className="flex w-150 flex-col gap-10">
      <Progress aria-label="Upload" value={50}>
        50% Completed
      </Progress>
      <Progress aria-label="Finished upload" value={100} status="success" />
      <Progress aria-label="Failed upload" value={73} status="failure" />
      <Progress aria-label="Waiting upload" value={null} />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("progressbar", { name: "Upload" })).toHaveAttribute("aria-valuenow", "50");
    await expect(canvas.getByRole("progressbar", { name: "Failed upload" })).toHaveAttribute(
      "aria-valuetext",
      "73%, failed",
    );
  },
};

export const Circular: Story = {
  render: () => (
    <div className="flex flex-wrap gap-10">
      <ProgressCircle aria-label="Upload" value={50} />
      <ProgressCircle aria-label="Finished upload" value={100} status="success" />
      <ProgressCircle aria-label="Failed upload" value={50} status="failure" />
      <ProgressCircle aria-label="Small upload" value={25} className="size-16 text-sm" />
    </div>
  ),
  play: async ({ canvas }) => {
    const circle = canvas.getByRole("progressbar", { name: "Upload" });
    await expect(circle).toHaveTextContent("50%");
    await expect(circle.getBoundingClientRect().width).toBe(120);
  },
};
