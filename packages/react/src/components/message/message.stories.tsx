import { CopyIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, screen, userEvent, waitFor } from "storybook/test";

import { Message, MessageActions, MessageText } from ".";
import { Button, IconButton } from "../button";

const meta = {
  title: "AI products/Message",
  component: Message,
  subcomponents: { MessageText, MessageActions },
  decorators: [
    (Story) => (
      <div className="flex w-150 max-w-full flex-col gap-6">
        <h2 className="sr-only">Booking app</h2>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Message>;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <>
      <Message from="user">
        <MessageText>When can we launch?</MessageText>
      </Message>
      <Message from="assistant" author="Brifl">
        <MessageText>In the second week of March.</MessageText>
        <MessageActions>
          <IconButton size="sm" variant="text" aria-label="Copy">
            <CopyIcon />
          </IconButton>
        </MessageActions>
      </Message>
    </>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "You" })).toBeInTheDocument();
    await expect(canvas.getByRole("heading", { name: "Brifl" })).toBeInTheDocument();
  },
};

/** Screen readers hear when a reply starts and when it is complete. */
export const Streaming: Story = {
  render: function Streaming() {
    const [streaming, setStreaming] = useState(true);
    return (
      <>
        <Message from="assistant" streaming={streaming}>
          <MessageText>{!streaming && <p>In the second week of March.</p>}</MessageText>
          <MessageActions>
            <IconButton size="sm" variant="text" aria-label="Copy">
              <CopyIcon />
            </IconButton>
          </MessageActions>
        </Message>
        <Button size="sm" onClick={() => setStreaming(false)}>
          Finish
        </Button>
      </>
    );
  },
  play: async ({ canvas }) => {
    await waitFor(() => expect(screen.getByText("Assistant is replying")).toBeInTheDocument());
    await expect(canvas.queryByRole("button", { name: "Copy" })).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Finish" }));
    await waitFor(() => expect(screen.getByText("Assistant replied")).toBeInTheDocument());
    await expect(canvas.getByRole("button", { name: "Copy" })).toBeVisible();
  },
};

export const PartlyWritten: Story = {
  render: () => (
    <Message from="assistant" streaming>
      <MessageText>
        <p>In the second week of</p>
      </MessageText>
    </Message>
  ),
};

export const Formatting: Story = {
  render: () => (
    <Message from="assistant">
      <MessageText>
        <h4>Budget</h4>
        <p>
          The total is <strong>€24,000</strong>, as in <a href="#budget">Budgets 2026</a>.
        </p>
        <table>
          <thead>
            <tr>
              <th scope="col">Part</th>
              <th scope="col">Cost</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Design</td>
              <td>€9,000</td>
            </tr>
          </tbody>
        </table>
        <ol>
          <li>Approve the budget.</li>
          <li>
            Save it as <code>budget.pdf</code>.
          </li>
        </ol>
        <pre>
          <code>total = 24000</code>
        </pre>
      </MessageText>
    </Message>
  ),
};
