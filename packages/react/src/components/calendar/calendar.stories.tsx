import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent } from "storybook/test";

import { Calendar } from ".";

const meta = {
  title: "Components/Calendar",
  component: Calendar,
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj;

const december = new Date(2021, 11, 1);
const onValueChange = fn();

export const Single: Story = {
  render: () => (
    <Calendar
      defaultMonth={december}
      min={new Date(2020, 0, 1)}
      max={new Date(2022, 0, 20)}
      onValueChange={onValueChange}
    />
  ),
  play: async ({ canvas }) => {
    const sixth = canvas.getByRole("button", { name: "Monday, December 6, 2021" });
    await userEvent.click(sixth);
    await expect(onValueChange).toHaveBeenLastCalledWith(new Date(2021, 11, 6));
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("button", { name: "Monday, December 13, 2021" })).toHaveFocus();
    await userEvent.click(canvas.getByRole("button", { name: "Next month" }));
    await expect(canvas.getByText("January 2022")).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Next year" })).toHaveAttribute("aria-disabled", "true");
    await expect(canvas.getByRole("button", { name: "Friday, January 21, 2022" })).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: "Previous year" }));
    await expect(canvas.getByText("January 2021")).toBeVisible();
  },
};

export const Range: Story = {
  render: () => (
    <Calendar
      mode="range"
      defaultValue={{ from: new Date(2021, 11, 6), to: new Date(2021, 11, 21) }}
      onValueChange={onValueChange}
    />
  ),
};

export const Turkish: Story = {
  render: () => <Calendar locale="tr-TR" weekStartsOn={1} defaultMonth={december} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Aralık 2021")).toBeVisible();
    await expect(canvas.getAllByRole("columnheader", { hidden: true })[0]).toHaveTextContent("Pz");
  },
};
