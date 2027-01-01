import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor } from "storybook/test";

import { Citation, Source, SourceList } from ".";
import { Message, MessageText } from "../message";

const meta = {
  title: "AI products/Sources",
  component: Citation,
  subcomponents: { SourceList, Source },
} satisfies Meta<typeof Citation>;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <div className="w-150 max-w-full">
      <h2 className="sr-only">Booking app</h2>
      <Message from="assistant">
        <MessageText>
          <p>
            The launch is in March.
            <Citation number={1} title="Kick-off notes.pdf" href="#notes" origin="Page 2">
              “March at the latest.”
            </Citation>
          </p>
        </MessageText>
        <SourceList>
          <Source title="Kick-off notes.pdf" href="#notes" origin="Page 2" />
          <Source title="A talk with Anna Berg" />
        </SourceList>
      </Message>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Kick-off notes.pdf" })).toHaveAttribute("href", "#notes");
    const citation = canvas.getByRole("button", { name: "Source 1, Kick-off notes.pdf" });
    citation.focus();
    await userEvent.keyboard("{Enter}");
    // The popover stays invisible until it has its position, which can take a moment.
    const quote = await screen.findByText("“March at the latest.”");
    await waitFor(() => expect(quote).toBeVisible());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByText("“March at the latest.”")).not.toBeInTheDocument());
    await waitFor(() => expect(citation).toHaveFocus());
  },
};
