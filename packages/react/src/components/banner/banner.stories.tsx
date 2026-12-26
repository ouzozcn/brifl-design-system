import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, userEvent } from "storybook/test";

import { Banner } from ".";
import { Button } from "../button";

const meta = {
  title: "Components/Banner",
  component: Banner,
  decorators: [
    (Story) => (
      <div className="w-150">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj;

const statuses = ["success", "error", "warning", "info"] as const;

export const Basic: Story = {
  render: function Basic() {
    const [open, setOpen] = useState<readonly string[]>(statuses);
    return (
      <div className="flex flex-col gap-6">
        {statuses
          .filter((status) => open.includes(status))
          .map((status) => (
            <Banner
              key={status}
              status={status}
              closeLabel={`Close the ${status} message`}
              onClose={() => setOpen(open.filter((other) => other !== status))}
            >
              This is the {status} message
            </Banner>
          ))}
      </div>
    );
  },
  play: async ({ canvas }) => {
    const banner = canvas.getAllByRole("status")[0]!;
    await expect(banner.getBoundingClientRect().height).toBe(56);
    await expect(canvas.getByRole("alert")).toHaveTextContent("This is the error message");
    await userEvent.click(canvas.getByRole("button", { name: "Close the success message" }));
    await expect(canvas.queryByText("This is the success message")).not.toBeInTheDocument();
  },
};

export const WithTitle: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      {statuses.map((status) => (
        <Banner key={status} status={status} title={`The ${status} title`} onClose={() => {}}>
          Detailed message content goes here. A banner with a title needs more space, so use it carefully. The text
          should not be longer than 240 characters.
        </Banner>
      ))}
    </div>
  ),
};

export const WithActions: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <Banner
        status="success"
        actions={
          <Button size="sm" variant="secondary">
            Undo
          </Button>
        }
      >
        Your request has been completed
      </Banner>
      <Banner
        actions={
          <>
            <Button size="sm" variant="secondary" className="border-destructive-strong text-destructive-strong">
              Decline
            </Button>
            <Button size="sm">Accept</Button>
          </>
        }
      >
        This banner needs your approval
      </Banner>
      <Banner
        status="warning"
        actions={
          <Button size="sm" variant="text" className="text-muted-foreground">
            Learn more
          </Button>
        }
      >
        Your plan ends in three days
      </Banner>
    </div>
  ),
  play: async ({ canvas }) => {
    for (const banner of canvas.getAllByRole("status")) {
      await expect(banner.getBoundingClientRect().height).toBe(56);
    }
  },
};
