import { PaperclipIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fireEvent, fn, userEvent } from "storybook/test";

import { PromptInput } from ".";
import { Attachment, AttachmentList } from "../attachment";
import { IconButton } from "../button";

const meta = {
  title: "AI products/Prompt Input",
  component: PromptInput,
  args: { "aria-label": "Message", placeholder: "Describe your project", onSend: fn(), onStop: fn() },
  decorators: [
    (Story) => (
      <div className="w-120 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PromptInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, args }) => {
    const field = canvas.getByRole("textbox", { name: "Message" });
    await expect(canvas.getByRole("button", { name: "Send" })).toBeDisabled();
    const height = field.offsetHeight;
    await userEvent.type(field, "First line{Shift>}{Enter}{/Shift}Second line{Shift>}{Enter}{/Shift}Third");
    await expect(field.offsetHeight).toBeGreaterThan(height);
    await expect(args.onSend).not.toHaveBeenCalled();
    await userEvent.keyboard("{Enter}");
    await expect(args.onSend).toHaveBeenCalledWith("First line\nSecond line\nThird");
    await expect(field).toHaveValue("");
    await userEvent.type(field, "Again");
    await userEvent.click(canvas.getByRole("button", { name: "Send" }));
    await expect(args.onSend).toHaveBeenLastCalledWith("Again");
    await expect(field).toHaveFocus();
  },
};

/** Enter confirms a word in Japanese, Chinese and Korean keyboards, so it does not send then. */
export const Composing: Story = {
  args: { defaultValue: "こんにちは" },
  play: async ({ canvas, args }) => {
    await fireEvent.keyDown(canvas.getByRole("textbox"), { key: "Enter", isComposing: true });
    await expect(args.onSend).not.toHaveBeenCalled();
  },
};

export const Running: Story = {
  render: function Running(args) {
    const [running, setRunning] = useState(true);
    return (
      <PromptInput
        {...args}
        running={running}
        onStop={() => {
          args.onStop?.();
          setRunning(false);
        }}
      />
    );
  },
  play: async ({ canvas, args }) => {
    const field = canvas.getByRole("textbox");
    await userEvent.type(field, "Next{Enter}");
    await expect(args.onSend).not.toHaveBeenCalled();
    await expect(field).toHaveValue("Next");
    await userEvent.click(canvas.getByRole("button", { name: "Stop" }));
    await expect(args.onStop).toHaveBeenCalledOnce();
    await expect(field).toHaveFocus();
    await expect(canvas.getByRole("button", { name: "Send" })).toBeEnabled();
  },
};

export const WithFiles: Story = {
  args: {
    attachments: (
      <AttachmentList>
        <Attachment name="Logo sketches.png" detail="840 KB" onRemove={fn()} />
      </AttachmentList>
    ),
    tools: (
      <IconButton size="sm" variant="text" aria-label="Attach a file">
        <PaperclipIcon />
      </IconButton>
    ),
  },
  play: async ({ canvas, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Send" }));
    await expect(args.onSend).toHaveBeenCalledWith("");
  },
};

export const Disabled: Story = { args: { disabled: true, defaultValue: "Not now" } };
