import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Meter } from ".";

const meta = {
  title: "Components/Meter",
  component: Meter,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Meter>;

export default meta;
type Story = StoryObj<typeof meta>;

/** New in code: Figma has no Meter page. The bar is the one of Progress. */
export const Default: Story = {
  args: { label: "Storage", value: 42 },
  play: async ({ canvas }) => {
    const meter = canvas.getByRole("meter", { name: "Storage" });
    await expect(meter).toHaveAttribute("aria-valuenow", "42");
    await expect(meter).toHaveTextContent("42%");
    const [track, bar] = ["meter-track", "meter-indicator"].map(
      (slot) => meter.querySelector(`[data-slot=${slot}]`)!.getBoundingClientRect().width,
    );
    await expect(track).toBe(320);
    await expect(bar).toBeCloseTo(320 * 0.42, 0);
  },
};

export const Statuses: Story = {
  args: { value: 0 },
  render: () => (
    <div className="flex flex-col gap-6">
      <Meter label="Password strength" value={100} status="success" aria-valuetext="Strong">
        Strong
      </Meter>
      <Meter label="Storage" value={8} max={10} status="warning" aria-valuetext="8 of 10 GB">
        8 of 10 GB
      </Meter>
      <Meter label="Seats" value={25} max={25} status="danger" aria-valuetext="25 of 25, none left">
        25 of 25, none left
      </Meter>
    </div>
  ),
};

export const WithoutLabel: Story = {
  args: { "aria-label": "Match", value: 64 },
  play: async ({ canvas }) => {
    const meter = canvas.getByRole("meter", { name: "Match" });
    const track = meter.querySelector("[data-slot=meter-track]")!.getBoundingClientRect();
    const value = meter.querySelector("[data-slot=meter-value]")!.getBoundingClientRect();
    await expect(track.right).toBeLessThan(value.left);
  },
};
