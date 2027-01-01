import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fn, userEvent } from "storybook/test";

import { SuggestedEdit, type SuggestedEditProps } from ".";

const meta = {
  title: "AI products/Suggested Edit",
  component: SuggestedEdit,
  args: {
    title: "Shorter goal",
    before: "The app should make it possible to book online.",
    after: "The app lets people book online.",
    onAccept: fn(),
    onDiscard: fn(),
  },
  decorators: [
    (Story) => (
      <div className="w-120 max-w-full">
        <h3 className="sr-only">Brief</h3>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SuggestedEdit>;

export default meta;
type Story = StoryObj<typeof meta>;

function Answerable(args: SuggestedEditProps) {
  const [status, setStatus] = useState<SuggestedEditProps["status"]>("pending");
  return (
    <SuggestedEdit {...args} status={status} onAccept={() => setStatus("accepted")} onDiscard={() => setStatus("discarded")} />
  );
}

export const Default: Story = {
  render: (args) => <Answerable {...args} />,
  play: async ({ canvas, canvasElement }) => {
    await expect(canvasElement.querySelectorAll("del")).toHaveLength(1);
    await expect(canvasElement.querySelector("del")).toHaveTextContent("Removed: should make it possible to");
    await expect(canvasElement.querySelector("ins")).toHaveTextContent("Added: lets people");
    await userEvent.click(canvas.getByRole("button", { name: "Accept" }));
    await expect(canvas.getByText("The app lets people book online.")).toBeVisible();
    await expect(canvas.getByRole("group", { name: "Shorter goal" })).toHaveFocus();
  },
};

export const Discard: Story = {
  render: (args) => <Answerable {...args} />,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Discard" }));
    await expect(canvas.getByText("The app should make it possible to book online.")).toBeVisible();
  },
};

/** Too long to compare word by word, so the whole text counts as changed. */
export const LongText: Story = {
  args: { before: "old words ".repeat(1200), after: "new words ".repeat(1200) },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll("del")).toHaveLength(1);
    await expect(canvasElement.querySelectorAll("ins")).toHaveLength(1);
  },
};
