import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent } from "storybook/test";

import { Switch } from ".";

const meta = {
  title: "Components/Toggle",
  component: Switch,
  args: { "aria-label": "Required", onCheckedChange: fn() },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The off color is darker than in Figma, so that the switch stands out from a white page. */
export const Off: Story = {
  play: async ({ args, canvas }) => {
    const toggle = canvas.getByRole("switch");
    const { width, height } = toggle.getBoundingClientRect();
    await expect([width, height]).toEqual([48, 24]);
    await userEvent.tab();
    await userEvent.keyboard(" ");
    await expect(toggle).toBeChecked();
    await userEvent.keyboard("{Enter}");
    await expect(toggle).not.toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(2);
  },
};

export const On: Story = { args: { defaultChecked: true } };

export const Disabled: Story = {
  render: (args) => (
    <div className="flex gap-6">
      <Switch {...args} disabled aria-label="Off" />
      <Switch {...args} disabled defaultChecked aria-label="On" />
    </div>
  ),
  play: async ({ args, canvas }) => {
    canvas.getByRole("switch", { name: "Off" }).click();
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};
