import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, userEvent, waitFor } from "storybook/test";

import { DatePicker, DateRangePicker } from ".";
import { Button } from "../button";
import { Field, FieldError, FieldLabel, Form } from "../field";

const meta = {
  title: "Components/Date Picker",
  component: DatePicker,
  subcomponents: { DateRangePicker },
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj;

const december = new Date(2021, 11, 1);
const onValueChange = fn();

export const Single: Story = {
  render: () => <DatePicker aria-label="Deadline" defaultMonth={december} onValueChange={onValueChange} />,
  play: async ({ canvas }) => {
    const field = canvas.getByRole("button", { name: "Deadline Select Date" });
    await expect(field.getBoundingClientRect().height).toBe(40);
    await userEvent.click(field);
    await userEvent.click(await screen.findByRole("button", { name: "Monday, December 6, 2021" }));
    await expect(onValueChange).toHaveBeenLastCalledWith(new Date(2021, 11, 6));
    await expect(field).toHaveTextContent("12/06/2021");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await waitFor(() => expect(field).toHaveFocus());
  },
};

export const StartAndEnd: Story = {
  render: () => <DateRangePicker aria-label="Campaign" defaultMonth={december} onValueChange={onValueChange} />,
  play: async ({ canvas }) => {
    const field = canvas.getByRole("button", { name: /Campaign/ });
    await userEvent.click(field);
    // The end can be chosen first.
    await userEvent.click(await screen.findByRole("button", { name: "Tuesday, December 21, 2021" }));
    await expect(field).toHaveTextContent("12/21/2021End Date");
    await userEvent.click(screen.getByRole("button", { name: "Monday, December 6, 2021" }));
    await expect(field).toHaveTextContent("12/06/202112/21/2021");
    await expect(onValueChange).toHaveBeenLastCalledWith({ from: new Date(2021, 11, 6), to: new Date(2021, 11, 21) });
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  },
};

const onSubmit = fn();

export const InForm: Story = {
  render: () => (
    <Form onFormSubmit={(values) => onSubmit(values)}>
      <Field name="deadline" validate={(value) => (value ? null : "Choose a date")}>
        <FieldLabel>Deadline</FieldLabel>
        <DatePicker name="deadline" defaultMonth={december} />
        <FieldError />
      </Field>
      <Button type="submit" className="self-start">
        Save
      </Button>
    </Form>
  ),
  play: async ({ canvas }) => {
    onSubmit.mockClear();
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await expect(await canvas.findByText("Choose a date")).toBeVisible();
    await expect(onSubmit).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("button", { name: /Deadline/ }));
    await userEvent.click(await screen.findByRole("button", { name: "Monday, December 6, 2021" }));
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await expect(canvas.getByRole("button", { name: "Deadline 12/06/2021" })).toBeVisible();
    await waitFor(() => expect(onSubmit).toHaveBeenLastCalledWith({ deadline: "2021-12-06" }));
  },
};

export const Disabled: Story = {
  render: () => <DatePicker aria-label="Deadline" disabled defaultValue={new Date(2021, 11, 6)} />,
};
