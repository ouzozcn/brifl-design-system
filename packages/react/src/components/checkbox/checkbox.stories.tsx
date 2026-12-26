import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fn, userEvent } from "storybook/test";

import { Checkbox, CheckboxGroup } from ".";
import { FieldLabel, Field, FieldItem } from "../field";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  subcomponents: { CheckboxGroup },
  args: { "aria-label": "Select row", onCheckedChange: fn() },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas }) => {
    const checkbox = canvas.getByRole("checkbox");
    await expect(checkbox.getBoundingClientRect().width).toBe(24);
    await userEvent.tab();
    await expect(checkbox).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(checkbox).toBeChecked();
    await userEvent.click(checkbox);
    await expect(checkbox).not.toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(2);
  },
};

export const Checked: Story = { args: { defaultChecked: true } };

export const PartiallyChecked: Story = {
  args: { indeterminate: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("checkbox")).toBePartiallyChecked();
  },
};

export const Disabled: Story = {
  render: (args) => (
    <div className="flex gap-6">
      <Checkbox {...args} disabled aria-label="Off" />
      <Checkbox {...args} disabled defaultChecked aria-label="On" />
    </div>
  ),
  play: async ({ args, canvas }) => {
    canvas.getByRole("checkbox", { name: "Off" }).click();
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

const files = ["Brandbook guide", "Source files", "Mockup images"];

/** The `parent` checkbox selects all, and shows a line while only some are selected. */
export const SelectAll: Story = {
  render: function SelectAll() {
    const [value, setValue] = useState(["Source files"]);
    return (
      <Field>
        <CheckboxGroup aria-label="Files" value={value} onValueChange={setValue} allValues={files}>
          <FieldItem>
            <FieldLabel>
              <Checkbox parent /> All files
            </FieldLabel>
          </FieldItem>
          {files.map((file) => (
            <FieldItem key={file} className="pl-8">
              <FieldLabel>
                <Checkbox value={file} /> {file}
              </FieldLabel>
            </FieldItem>
          ))}
        </CheckboxGroup>
      </Field>
    );
  },
  play: async ({ canvas }) => {
    const all = canvas.getByRole("checkbox", { name: "All files" });
    await expect(all).toBePartiallyChecked();
    await userEvent.click(all);
    for (const file of files) {
      await expect(canvas.getByRole("checkbox", { name: file })).toBeChecked();
    }
  },
};
