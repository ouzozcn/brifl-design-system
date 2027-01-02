import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, userEvent, waitFor } from "storybook/test";

import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from ".";
import { Button } from "../button";

const meta = {
  title: "Components/Alert Dialog",
  component: AlertDialog,
  subcomponents: {
    AlertDialogTrigger,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogBody,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogClose,
  },
  parameters: { docs: { story: { inline: false, height: "420px" } } },
} satisfies Meta<typeof AlertDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

const onDelete = fn();

export const Default: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="secondary">Delete brief</Button>} />
      <AlertDialogContent>
        <AlertDialogHeader status="danger">
          <AlertDialogTitle>Delete this brief?</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogBody>
          <AlertDialogDescription>The brief and its answers are removed for everyone.</AlertDialogDescription>
        </AlertDialogBody>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="text">Cancel</Button>} />
          <AlertDialogClose
            render={
              <Button variant="destructive" onClick={onDelete}>
                Delete
              </Button>
            }
          />
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  play: async ({ canvas }) => {
    onDelete.mockClear();
    const trigger = canvas.getByRole("button", { name: "Delete brief" });
    await userEvent.click(trigger);
    const dialog = await screen.findByRole("alertdialog", { name: "Delete this brief?" });
    await waitFor(() => expect(dialog).toBeVisible());
    await expect(dialog).toHaveAccessibleDescription(/removed for everyone/);
    // The safe answer comes first, so Enter cannot delete by accident.
    await waitFor(() => expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus());

    // A click next to it does not count as an answer.
    await userEvent.click(document.querySelector("[data-slot=dialog-viewport]")!);
    await new Promise((resolve) => setTimeout(resolve, 300));
    await expect(dialog).toBeVisible();

    await userEvent.click(screen.getByRole("button", { name: "Delete" }));
    await expect(onDelete).toHaveBeenCalledOnce();
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const Warning: Story = {
  render: () => (
    <AlertDialog defaultOpen>
      <AlertDialogContent>
        <AlertDialogHeader status="warning">
          <AlertDialogTitle>Close this brief?</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogBody>
          <AlertDialogDescription>People who have not answered yet will lose access to it.</AlertDialogDescription>
        </AlertDialogBody>
        <AlertDialogFooter>
          <AlertDialogClose
            render={
              <Button variant="text">
                Cancel
              </Button>
            }
          />
          <AlertDialogClose render={<Button variant="warning">Proceed</Button>} />
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  play: async () => {
    const dialog = await screen.findByRole("alertdialog", { name: "Close this brief?" });
    await waitFor(() => expect(dialog).toBeVisible());
  },
};
