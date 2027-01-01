import { CalendarBlankIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent } from "storybook/test";

import { Suggestion, SuggestionList } from ".";

const meta = {
  title: "AI products/Suggestion",
  component: Suggestion,
  subcomponents: { SuggestionList },
} satisfies Meta<typeof Suggestion>;

export default meta;
type Story = StoryObj;

const onClick = fn();

export const Default: Story = {
  render: () => (
    <SuggestionList>
      <Suggestion onClick={onClick}>Write a brief from my notes</Suggestion>
      <Suggestion icon={<CalendarBlankIcon />}>Plan the next four weeks</Suggestion>
      <Suggestion disabled>Not available</Suggestion>
    </SuggestionList>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("list", { name: "Suggestions" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Write a brief from my notes" }));
    await expect(onClick).toHaveBeenCalledOnce();
  },
};
