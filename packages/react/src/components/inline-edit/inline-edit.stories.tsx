import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent } from "storybook/test";

import { InlineEdit } from ".";

const meta = {
  title: "Components/Inline Edit",
  component: InlineEdit,
  decorators: [
    (Story) => (
      <div className="w-150">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof InlineEdit>;

export default meta;
type Story = StoryObj;

const onSave = fn();

export const WithButtons: Story = {
  render: () => <InlineEdit aria-label="Brief name" onValueChange={onSave} />,
  play: async ({ canvas }) => {
    onSave.mockClear();
    const text = canvas.getByRole("button", { name: "Brief name: Click to enter a text" });
    await expect(text.getBoundingClientRect().height).toBe(40);
    await userEvent.click(text);
    await expect(canvas.getByRole("textbox", { name: "Brief name" })).toHaveFocus();
    await userEvent.keyboard("Summer campaign");
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await expect(onSave).toHaveBeenCalledExactlyOnceWith("Summer campaign");
    const saved = canvas.getByRole("button", { name: "Brief name: Summer campaign" });
    await expect(saved).toHaveFocus();
    await userEvent.keyboard("{Enter}Winter{Escape}");
    await expect(canvas.getByRole("button", { name: "Brief name: Summer campaign" })).toHaveFocus();
    await userEvent.click(canvas.getByRole("button"));
    await userEvent.click(canvas.getByRole("button", { name: "Cancel" }));
    await expect(onSave).toHaveBeenCalledOnce();
  },
};

export const WithoutButtons: Story = {
  render: () => <InlineEdit aria-label="Brief name" buttons={false} defaultValue="Summer campaign" />,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button"));
    await userEvent.keyboard("Winter campaign");
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Brief name: Winter campaign" })).toBeVisible();
  },
};

export const Small: Story = {
  render: () => <InlineEdit aria-label="Answer" size="sm" placeholder="Type answer" />,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button"));
    await expect(getComputedStyle(canvas.getByRole("textbox", { name: "Answer" })).outlineStyle).toBe("solid");
  },
};

export const Disabled: Story = {
  render: () => <InlineEdit aria-label="Brief name" disabled defaultValue="Summer campaign" />,
};
