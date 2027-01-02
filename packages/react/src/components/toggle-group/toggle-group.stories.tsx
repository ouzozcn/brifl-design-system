import { TextBIcon, TextItalicIcon, TextUnderlineIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { ToggleGroup, ToggleGroupItem } from ".";

const meta = {
  title: "Components/Toggle Group",
  component: ToggleGroup,
  subcomponents: { ToggleGroupItem },
} satisfies Meta<typeof ToggleGroup>;

export default meta;
type Story = StoryObj;

/** New in code: Figma has no Toggle Group page. */
export const Default: Story = {
  render: () => (
    <ToggleGroup aria-label="Period" defaultValue={["week"]}>
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
      <ToggleGroupItem value="month">Month</ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("group", { name: "Period" }).getBoundingClientRect().height).toBe(40);
    const week = canvas.getByRole("button", { name: "Week" });
    const month = canvas.getByRole("button", { name: "Month" });
    await userEvent.click(month);
    await expect(month).toHaveAttribute("aria-pressed", "true");
    await expect(week).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard("{ArrowLeft}");
    await expect(week).toHaveFocus();
  },
};

export const Multiple: Story = {
  render: () => (
    <ToggleGroup multiple aria-label="Text style" defaultValue={["bold"]}>
      <ToggleGroupItem value="bold" aria-label="Bold">
        <TextBIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <TextItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline" disabled>
        <TextUnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Italic" }));
    await expect(canvas.getByRole("button", { name: "Bold" })).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByRole("button", { name: "Italic" })).toHaveAttribute("aria-pressed", "true");
  },
};

export const Vertical: Story = {
  render: () => (
    <ToggleGroup orientation="vertical" aria-label="Period" defaultValue={["day"]}>
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
    </ToggleGroup>
  ),
};
