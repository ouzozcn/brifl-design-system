import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent } from "storybook/test";

import { Radio, RadioGroup } from ".";
import { Field, FieldItem, FieldLabel } from "../field";

const meta = {
  title: "Components/Radio",
  component: RadioGroup,
  subcomponents: { Radio },
  args: { "aria-label": "Plan", defaultValue: "free", onValueChange: fn() },
  render: (args) => (
    <Field>
      <RadioGroup {...args}>
        {["free", "team", "company"].map((plan) => (
          <FieldItem key={plan}>
            <FieldLabel className="capitalize">
              <Radio value={plan} /> {plan}
            </FieldLabel>
          </FieldItem>
        ))}
      </RadioGroup>
    </Field>
  ),
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Tab moves to the group. The arrow keys change the choice. */
export const Default: Story = {
  play: async ({ args, canvas }) => {
    const free = canvas.getByRole("radio", { name: "free" });
    await expect(free.getBoundingClientRect().width).toBe(20);
    await userEvent.tab();
    await expect(free).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("radio", { name: "team" })).toBeChecked();
    await expect(free).not.toBeChecked();
    await expect(args.onValueChange).toHaveBeenCalledOnce();
  },
};

export const Disabled: Story = { args: { disabled: true } };
