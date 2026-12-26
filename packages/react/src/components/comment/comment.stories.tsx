import { PaperclipIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fn, userEvent } from "storybook/test";

import {
  Comment,
  CommentActions,
  CommentLikeButton,
  CommentReplies,
  CommentReplyButton,
  CommentReplyForm,
  CommentText,
} from ".";
import { Avatar } from "../avatar";
import { IconButton } from "../button";

const meta = {
  title: "Components/Comment",
  component: Comment,
  subcomponents: { CommentText, CommentActions, CommentLikeButton, CommentReplyButton, CommentReplyForm, CommentReplies },
  decorators: [
    (Story) => (
      <div className="w-200 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Comment>;

export default meta;
type Story = StoryObj;

const onReply = fn();

export const Default: Story = {
  render: function Default() {
    const [liked, setLiked] = useState(false);
    const [replying, setReplying] = useState(false);
    return (
      <Comment
        avatar={<Avatar name="Clara Schmidt" color="amber" />}
        author="Clara Schmidt"
        detail="User Experience Designer"
        time="30 mins ago"
      >
        <CommentText>
          The second page is easier to read now. Could we move the budget to the top, so that people see it before
          they start?
        </CommentText>
        <CommentActions>
          <CommentLikeButton count={liked ? 5 : 4} pressed={liked} onPressedChange={setLiked} />
          <CommentReplyButton count={0} aria-expanded={replying} onClick={() => setReplying(!replying)} />
        </CommentActions>
        {replying && (
          <CommentReplyForm
            placeholder="Reply to Clara Schmidt"
            onReply={onReply}
            tools={
              <IconButton type="button" size="sm" variant="text" aria-label="Attach a file" className="text-placeholder">
                <PaperclipIcon className="size-6!" />
              </IconButton>
            }
          />
        )}
      </Comment>
    );
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("article", { name: "Clara Schmidt" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Like, 4" }));
    await expect(canvas.getByRole("button", { name: "Like, 5" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Reply, 0" }));
    const field = canvas.getByRole("textbox", { name: "Reply to Clara Schmidt" });
    await userEvent.type(field, "Good idea");
    await userEvent.click(canvas.getByRole("button", { name: "Reply" }));
    await expect(onReply).toHaveBeenLastCalledWith("Good idea");
    await expect(field).toHaveValue("");
  },
};

export const WithReplies: Story = {
  render: () => (
    <Comment
      avatar={<Avatar name="Clara Schmidt" color="amber" />}
      author="Clara Schmidt"
      detail="User Experience Designer"
      time="30 mins ago"
    >
      <CommentText>Who can check the numbers?</CommentText>
      <CommentActions>
        <CommentLikeButton count={4} />
        <CommentReplyButton count={1} />
      </CommentActions>
      <CommentReplies>
        <Comment
          avatar={<Avatar name="Ulke Regal" color="navy" />}
          author="Ulke Regal"
          detail="Product Manager"
          time="3 mins ago"
        >
          <CommentText>
            <a href="#clara">Clara Schmidt</a> I can do it today.
          </CommentText>
        </Comment>
      </CommentReplies>
    </Comment>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.queryByText("Ulke Regal")).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Show replies" }));
    await expect(canvas.getByText("Ulke Regal")).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Hide replies" })).toHaveAttribute("aria-expanded", "true");
  },
};
