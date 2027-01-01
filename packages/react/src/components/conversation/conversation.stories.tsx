import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor } from "storybook/test";

import { Conversation } from ".";
import { Message, MessageText } from "../message";

const meta = {
  title: "AI products/Conversation",
  component: Conversation,
} satisfies Meta<typeof Conversation>;

export default meta;
type Story = StoryObj;

function Messages({ count }: { count: number }) {
  return (
    <div className="flex h-80 w-100 max-w-full flex-col">
      <h2 className="sr-only">Booking app</h2>
      <Conversation>
        {Array.from({ length: count }, (_, index) => (
          <Message key={index} from={index % 2 ? "assistant" : "user"}>
            <MessageText>{`Message ${index + 1}`}</MessageText>
          </Message>
        ))}
      </Conversation>
    </div>
  );
}

const distanceToEnd = (log: HTMLElement) => log.scrollHeight - log.scrollTop - log.clientHeight;

export const Default: Story = {
  render: () => <Messages count={20} />,
  play: async ({ canvas }) => {
    const log = canvas.getByRole("log", { name: "Conversation" });
    await waitFor(() => expect(distanceToEnd(log)).toBeLessThan(2));
    log.scrollTop = 0;
    const button = await canvas.findByRole("button", { name: "Latest message" });
    await userEvent.click(button);
    await waitFor(() => expect(button).not.toBeInTheDocument());
    await expect(distanceToEnd(log)).toBeLessThan(2);
    await expect(log).toHaveFocus();
  },
};

/** It follows new content at the end, but not while people read something further up. */
export const Following: Story = {
  render: () => <Messages count={10} />,
  play: async ({ canvas }) => {
    const log = canvas.getByRole("log");
    await waitFor(() => expect(distanceToEnd(log)).toBeLessThan(2));
    const last = canvas.getAllByRole("article").at(-1)!;
    last.style.minHeight = "300px";
    await waitFor(() => expect(distanceToEnd(log)).toBeLessThan(2));
    log.scrollTop = 0;
    await canvas.findByRole("button", { name: "Latest message" });
    last.style.minHeight = "600px";
    await new Promise(requestAnimationFrame);
    await new Promise(requestAnimationFrame);
    await expect(log.scrollTop).toBe(0);
  },
};

export const Short: Story = {
  render: () => <Messages count={2} />,
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

/** Scrolling up counts at once, also when the browser has not yet reported the last jump to the end. */
export const ScrollUpDuringReply: Story = {
  render: () => <Messages count={10} />,
  play: async ({ canvas }) => {
    const log = canvas.getByRole("log");
    await waitFor(() => expect(distanceToEnd(log)).toBeLessThan(2));
    log.scrollTop = 0;
    await userEvent.click(await canvas.findByRole("button", { name: "Latest message" }));
    const last = canvas.getAllByRole("article").at(-1)!;
    await new Promise<void>((resolve) => {
      // Runs right after the component has followed the new height, and before the scroll event.
      const observer = new ResizeObserver(() => {
        if (last.style.minHeight === "") return;
        observer.disconnect();
        log.scrollTop = 0;
        resolve();
      });
      observer.observe(last.parentElement!);
      last.style.minHeight = "300px";
    });
    await expect(await canvas.findByRole("button", { name: "Latest message" })).toBeVisible();
  },
};
