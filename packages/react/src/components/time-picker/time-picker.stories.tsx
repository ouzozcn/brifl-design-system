import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, userEvent, waitFor, within } from "storybook/test";

import { TimePicker } from ".";

const meta = {
  title: "Components/Time Picker",
  component: TimePicker,
} satisfies Meta<typeof TimePicker>;

export default meta;
type Story = StoryObj;

const onValueChange = fn();

export const Default: Story = {
  render: () => <TimePicker aria-label="Start" onValueChange={onValueChange} />,
  play: async ({ canvas }) => {
    onValueChange.mockClear();
    const field = canvas.getByRole("button", { name: "Start Select Time" });
    await userEvent.click(field);
    const hours = within(await screen.findByRole("radiogroup", { name: "Hour" }));
    const minutes = within(screen.getByRole("radiogroup", { name: "Minute" }));
    await userEvent.click(hours.getByRole("radio", { name: "03" }));
    await expect(onValueChange).not.toHaveBeenCalled();
    await userEvent.click(minutes.getByRole("radio", { name: "40" }));
    await expect(onValueChange).toHaveBeenLastCalledWith("03:40");
    await userEvent.click(screen.getByRole("radio", { name: "PM" }));
    await expect(onValueChange).toHaveBeenLastCalledWith("15:40");
    await expect(field).toHaveTextContent("03:40 PM");
    await userEvent.click(hours.getByRole("radio", { name: "12" }));
    await expect(onValueChange).toHaveBeenLastCalledWith("12:40");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  },
};

export const TwentyFourHours: Story = {
  render: () => <TimePicker aria-label="Start" hour12={false} minuteStep={15} defaultValue="15:45" />,
};

export const Disabled: Story = { render: () => <TimePicker aria-label="Start" disabled defaultValue="03:40" /> };
