import { StarIcon, TextBIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent } from "storybook/test";

import { Toggle } from ".";

const meta = {
  title: "Components/Toggle",
  component: Toggle,
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

/** New in code. The Toggle in Figma is the Switch here. */
export const Default: Story = {
  args: {
    onPressedChange: fn(),
    children: (
      <>
        <StarIcon />
        Follow
      </>
    ),
  },
  play: async ({ canvas, args }) => {
    const toggle = canvas.getByRole("button", { name: "Follow" });
    await expect(toggle.getBoundingClientRect().height).toBe(40);
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect(args.onPressedChange).toHaveBeenLastCalledWith(true, expect.anything());
    await userEvent.keyboard(" ");
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
  },
};

export const Variants: Story = {
  render: () => (
    <div className="grid grid-cols-4 gap-4">
      {(["secondary", "text"] as const).flatMap((variant) =>
        (["md", "sm"] as const).flatMap((size) =>
          [false, true].map((pressed) => (
            <Toggle
              key={`${variant}-${size}-${pressed}`}
              aria-label={`Bold, ${variant}, ${size}, ${pressed ? "on" : "off"}`}
              variant={variant}
              size={size}
              defaultPressed={pressed}
            >
              <TextBIcon />
            </Toggle>
          )),
        ),
      )}
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex gap-4">
      <Toggle disabled>Off</Toggle>
      <Toggle disabled defaultPressed>
        On
      </Toggle>
    </div>
  ),
};
