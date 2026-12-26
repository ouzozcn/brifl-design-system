import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent } from "storybook/test";

import { EmojiRating, Rating } from ".";

const meta = {
  title: "Components/Rating",
  component: Rating,
  subcomponents: { EmojiRating },
} satisfies Meta<typeof Rating>;

export default meta;
type Story = StoryObj;

const onRate = fn();

export const Stars: Story = {
  render: () => <Rating aria-label="Rate this brief" onValueChange={onRate} />,
  play: async ({ canvas }) => {
    const third = canvas.getByRole("radio", { name: "3 stars" });
    await expect(third.querySelector("svg")!.getBoundingClientRect().width).toBe(24);
    await userEvent.click(third);
    await expect(onRate).toHaveBeenLastCalledWith(3);
    await expect(third).toBeChecked();
    await userEvent.keyboard("{ArrowRight}");
    await expect(onRate).toHaveBeenLastCalledWith(4);
  },
};

export const StarStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <Rating aria-label="Not rated" />
      <Rating aria-label="Rated" defaultValue={3} />
      <Rating aria-label="Read only" readOnly defaultValue={4} />
      <Rating aria-label="Disabled" disabled />
      <Rating aria-label="Disabled after rating" disabled defaultValue={3} />
    </div>
  ),
};

export const Emoji: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <EmojiRating aria-label="How was it?" onValueChange={onRate} />
      <EmojiRating aria-label="Rated" defaultValue="like" />
      <EmojiRating aria-label="Disabled" disabled />
      <EmojiRating aria-label="Disabled after rating" disabled defaultValue="neutral" />
    </div>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getAllByRole("radio", { name: "Dislike" })[0]!);
    await expect(onRate).toHaveBeenLastCalledWith("dislike");
  },
};
