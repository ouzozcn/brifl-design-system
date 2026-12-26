import { UserIcon } from "@brifl/icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, userEvent, waitFor } from "storybook/test";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
} from ".";
import { Button } from "../button";
import { Field, FieldError, FieldLabel, Form } from "../field";

const fields = [
  { value: "ux", label: "User Experience Design" },
  { value: "ui", label: "User Interface Design" },
  { value: "product", label: "Product Design" },
  { value: "industrial", label: "Industrial Design" },
  { value: "interior", label: "Interior Design" },
  { value: "graphic", label: "Graphic Design" },
];

const options = fields.map(({ value, label }) => (
  <SelectItem key={value} value={value}>
    {label}
  </SelectItem>
));

const meta = {
  title: "Components/Select",
  component: Select,
  subcomponents: {
    SelectTrigger,
    SelectContent,
    SelectItem,
    SelectGroup,
    SelectGroupLabel,
    SelectSeparator,
  },
  parameters: { docs: { story: { inline: false, height: "380px" } } },
  decorators: [
    (Story) => (
      <div className="m-4 w-125">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

const onValueChange = fn();

export const Default: Story = {
  render: () => (
    <Select items={fields} onValueChange={(value) => onValueChange(value)}>
      <SelectTrigger aria-label="Field of design" placeholder="Select an option" />
      <SelectContent>{options}</SelectContent>
    </Select>
  ),
  play: async ({ canvas }) => {
    onValueChange.mockClear();
    const trigger = canvas.getByRole("combobox", { name: "Field of design" });
    await expect(trigger).toHaveTextContent("Select an option");
    await expect(trigger.offsetHeight).toBe(48);

    // Keyboard: open, type to find, choose.
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    const list = await screen.findByRole("listbox");
    await waitFor(() => expect(list).toBeVisible());
    await userEvent.keyboard("prod");
    await waitFor(() =>
      expect(screen.getByRole("option", { name: "Product Design" })).toHaveAttribute("data-highlighted"),
    );
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
    await expect(trigger).toHaveTextContent("Product Design");
    await expect(onValueChange).toHaveBeenCalledExactlyOnceWith("product");
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const Opened: Story = {
  render: () => (
    <Select items={fields} defaultValue="product" defaultOpen>
      <SelectTrigger aria-label="Field of design" />
      <SelectContent>{options}</SelectContent>
    </Select>
  ),
  play: async ({ canvasElement }) => {
    const option = await screen.findByRole("option", { name: "Product Design" });
    await expect(option).toHaveAttribute("aria-selected", "true");
    // The list opens 8 px below the field, at the same width, with its text under the value.
    const trigger = canvasElement.querySelector<HTMLElement>("[data-slot=select-trigger]")!;
    const popup = option.closest<HTMLElement>("[data-slot=select-content]")!;
    const value = trigger.querySelector("[data-slot=select-value]")!;
    const text = option.querySelector("[data-slot=select-item-text]")!;
    await waitFor(async () => {
      const box = trigger.getBoundingClientRect();
      const list = popup.getBoundingClientRect();
      await expect(Math.abs(list.top - box.bottom - 8)).toBeLessThanOrEqual(1);
      await expect(Math.abs(list.width - box.width)).toBeLessThanOrEqual(1);
      await expect(
        Math.abs(text.getBoundingClientRect().left - value.getBoundingClientRect().left),
      ).toBeLessThanOrEqual(1);
    });
  },
};

/** For toolbars and filters. The outline appears while the list is open. */
export const Secondary: Story = {
  render: () => (
    <Select items={fields}>
      <SelectTrigger variant="secondary" className="w-60" aria-label="Field of design" placeholder="Select an option" />
      <SelectContent>{options}</SelectContent>
    </Select>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <Select items={{ elif: "Elif", mert: "Mert" }}>
      <SelectTrigger startIcon={<UserIcon />} aria-label="User" placeholder="Select user" />
      <SelectContent>
        <SelectItem value="elif">Elif</SelectItem>
        <SelectItem value="mert">Mert</SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Select items={fields} defaultValue="ux" disabled>
      <SelectTrigger aria-label="Field of design" />
      <SelectContent>{options}</SelectContent>
    </Select>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox")).toBeDisabled();
  },
};

/** With `multiple` the list stays open after each choice. */
export const Multiple: Story = {
  render: () => (
    <Select items={fields} multiple defaultValue={["ux"]}>
      <SelectTrigger aria-label="Fields of design" placeholder="Select options" />
      <SelectContent>{options}</SelectContent>
    </Select>
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("combobox");
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole("option", { name: "Graphic Design" }));
    await expect(trigger).toHaveTextContent("User Experience Design, Graphic Design");
    await waitFor(() => expect(screen.getByRole("listbox")).toBeVisible());
  },
};

export const Groups: Story = {
  render: () => (
    <Select items={fields} defaultOpen>
      <SelectTrigger aria-label="Field of design" placeholder="Select an option" />
      <SelectContent>
        <SelectGroup>
          <SelectGroupLabel>Digital</SelectGroupLabel>
          {options.slice(0, 2)}
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>Physical</SelectGroupLabel>
          {options.slice(3, 5)}
          <SelectItem value="fashion" disabled>
            Fashion Design
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
  play: async () => {
    await expect(await screen.findByRole("group", { name: "Physical" })).toBeVisible();
    await expect(screen.getByRole("option", { name: "Fashion Design" })).toHaveAttribute("aria-disabled", "true");
  },
};

const onSubmit = fn();

/** Inside a Field, the label names the select and the error shows below it. */
export const InForm: Story = {
  render: () => (
    <Form onFormSubmit={(values) => onSubmit(values)}>
      <Field name="field">
        <FieldLabel>Field of design</FieldLabel>
        <Select items={fields} required>
          <SelectTrigger placeholder="Select an option" />
          <SelectContent>{options}</SelectContent>
        </Select>
        <FieldError match="valueMissing">Choose a field of design</FieldError>
      </Field>
      <Button type="submit" className="self-start">
        Save
      </Button>
    </Form>
  ),
  play: async ({ canvas }) => {
    onSubmit.mockClear();
    const save = canvas.getByRole("button", { name: "Save" });
    const trigger = canvas.getByRole("combobox", { name: "Field of design" });
    await userEvent.click(save);
    await expect(await canvas.findByText("Choose a field of design")).toBeVisible();
    await expect(trigger).toHaveAttribute("aria-invalid", "true");
    await expect(onSubmit).not.toHaveBeenCalled();

    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole("option", { name: "Interior Design" }));
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
    await userEvent.click(save);
    await waitFor(() => expect(onSubmit).toHaveBeenCalledExactlyOnceWith({ field: "interior" }));
  },
};
