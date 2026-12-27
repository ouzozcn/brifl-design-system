import { UserIcon } from "@phosphor-icons/react";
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
      <div className="m-4 w-125 max-w-[calc(100%-2rem)]">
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
    await expect(trigger.offsetHeight).toBe(40);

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
    const items = screen.getAllByRole("option");
    await waitFor(async () => {
      await expect(popup.offsetHeight).toBe(224);
      await expect(items[1]!.getBoundingClientRect().top - items[0]!.getBoundingClientRect().top).toBeCloseTo(36);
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

/** Each choice becomes a tag and leaves the list. */
export const Multiple: Story = {
  render: () => (
    <Select items={fields} multiple defaultValue={["product"]}>
      <SelectTrigger aria-label="Fields of design" placeholder="Select multiple options" />
      <SelectContent hideChosen>{options}</SelectContent>
    </Select>
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("combobox");
    await expect(trigger.offsetHeight).toBe(40);
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole("option", { name: "Graphic Design" }));
    await expect(trigger).toHaveTextContent("Product Design, Graphic Design");
    await waitFor(() => expect(screen.getByRole("listbox")).toBeVisible());
    await expect(screen.queryByRole("option", { name: "Graphic Design" })).not.toBeInTheDocument();

    // The keyboard still works after the chosen option has left the list.
    await userEvent.keyboard("{Home}{Enter}");
    await expect(trigger).toHaveTextContent("Product Design, Graphic Design, User Experience Design");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());

    await userEvent.click(canvas.getByRole("button", { name: "Remove Product Design" }));
    await expect(trigger).toHaveTextContent("Graphic Design, User Experience Design");
    await expect(trigger).toHaveFocus();
    await userEvent.click(canvas.getByRole("button", { name: "Remove all" }));
    await expect(trigger).toHaveTextContent("Select multiple options");
  },
};

export const MultipleWithCheckboxes: Story = {
  render: () => (
    <Select items={fields} multiple defaultOpen defaultValue={["product", "graphic"]}>
      <SelectTrigger aria-label="Fields of design" placeholder="Select multiple options" />
      <SelectContent indicator="checkbox">{options}</SelectContent>
    </Select>
  ),
  play: async () => {
    const option = await screen.findByRole("option", { name: "Industrial Design" });
    await expect(option.offsetHeight).toBe(36);
    await userEvent.click(option);
    await expect(option).toHaveAttribute("aria-selected", "true");
    await userEvent.click(option);
    await expect(option).toHaveAttribute("aria-selected", "false");
  },
};

export const WithRadioButtons: Story = {
  render: () => (
    <Select items={fields} defaultOpen defaultValue="ui">
      <SelectTrigger aria-label="Field of design" placeholder="Select an option" />
      <SelectContent indicator="radio">{options}</SelectContent>
    </Select>
  ),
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
    const group = await screen.findByRole("group", { name: "Physical" });
    await waitFor(() => expect(group).toBeVisible());
    await expect(screen.getByRole("option", { name: "Fashion Design" })).toHaveAttribute("aria-disabled", "true");
  },
};

const countries = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Andorra",
  "Angola",
  "Antigua and Barbuda",
  "Argentina",
  "Cambodia",
  "Cameroon",
  "Canada",
  "Türkiye",
].map((name) => ({ value: name, label: name }));

/** `searchable` adds a search field, for long lists. */
export const WithSearch: Story = {
  render: () => (
    <Select items={countries} searchable>
      <SelectTrigger aria-label="Country" placeholder="Choose your country" />
      <SelectContent searchPlaceholder="Search your country" emptyMessage="No country found">
        {countries.map(({ value, label }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("combobox", { name: "Country" });
    await userEvent.click(trigger);
    const search = await screen.findByRole("searchbox", { name: "Search your country" });
    await waitFor(() => expect(search).toHaveFocus());
    await expect(screen.getByRole("listbox", { name: "Search your country" })).toBeInTheDocument();
    await userEvent.keyboard("zz");
    await waitFor(() => expect(screen.getByText("No country found")).toBeVisible());
    await userEvent.clear(search);
    await userEvent.keyboard("ca");
    await waitFor(() => expect(screen.queryByRole("option", { name: "Albania" })).not.toBeInTheDocument());
    await expect(screen.getByRole("option", { name: "Canada" })).toBeVisible();
    await userEvent.clear(search);
    await userEvent.keyboard("canada{Enter}");
    await waitFor(() => expect(trigger).toHaveTextContent("Canada"));
    // The accessibility check runs next, so let the closing animation end first.
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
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
