import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor } from "storybook/test";

import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from ".";
import { Button } from "../button";

const meta = {
  title: "Components/Popover",
  component: Popover,
  subcomponents: { PopoverTrigger, PopoverContent, PopoverTitle, PopoverDescription, PopoverClose },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary">Share</Button>} />
      <PopoverContent className="w-80">
        <PopoverTitle>Share this brief</PopoverTitle>
        <PopoverDescription>Everyone with the link can read it.</PopoverDescription>
        <PopoverClose
          render={
            <Button size="sm" className="mt-4">
              Copy link
            </Button>
          }
        />
      </PopoverContent>
    </Popover>
  ),
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Share" });
    await userEvent.click(button);
    await expect(await screen.findByRole("dialog", { name: "Share this brief" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Copy link" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await expect(button).toHaveFocus();
  },
};
