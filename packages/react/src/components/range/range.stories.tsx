import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent } from "storybook/test";

import { Range } from ".";

const meta = {
  title: "Components/Range",
  component: Range,
  decorators: [
    (Story) => (
      <div className="w-150">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Range>;

export default meta;
type Story = StoryObj;

const onValueChange = fn();

export const Default: Story = {
  render: () => <Range aria-label="Budget" defaultValue={50} onValueChange={(value) => onValueChange(value)} />,
  play: async ({ canvas }) => {
    await userEvent.tab();
    const slider = canvas.getByRole("slider", { name: "Budget" });
    await expect(slider).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(onValueChange).toHaveBeenLastCalledWith(51);
    await userEvent.keyboard("{Home}");
    await expect(slider).toHaveAttribute("aria-valuenow", "0");
  },
};

export const StartAndEnd: Story = {
  render: () => (
    <Range aria-label="Price" thumbLabels={["Lowest price", "Highest price"]} defaultValue={[20, 70]} />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("group", { name: "Price" })).toBeVisible();
    await expect(canvas.getByRole("slider", { name: "Highest price" })).toHaveAttribute("aria-valuenow", "70");
  },
};

export const Disabled: Story = { render: () => <Range aria-label="Budget" disabled defaultValue={50} /> };
