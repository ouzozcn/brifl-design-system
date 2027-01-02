import { PaperPlaneTiltIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, userEvent, waitFor } from "storybook/test";

import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogMedia,
  DialogTitle,
  DialogTrigger,
} from ".";
import { Button } from "../button";
import { Field, FieldLabel, Form } from "../field";
import { Input } from "../input";

const meta = {
  title: "Components/Dialog",
  component: Dialog,
  subcomponents: {
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogMedia,
    DialogTitle,
    DialogBody,
    DialogDescription,
    DialogFooter,
    DialogClose,
  },
  parameters: { docs: { story: { inline: false, height: "420px" } } },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

const onConfirm = fn();

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button>Send brief</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Send this brief?</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>
            Everyone you invited gets an e-mail with a link to the brief. They can answer until Friday.
          </DialogDescription>
          <p>You can still change the questions after you send it.</p>
        </DialogBody>
        <DialogFooter>
          <DialogClose
            render={
              <Button variant="text">
                Skip
              </Button>
            }
          />
          <DialogClose render={<Button onClick={onConfirm}>Confirm</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvas }) => {
    onConfirm.mockClear();
    const trigger = canvas.getByRole("button", { name: "Send brief" });
    await userEvent.click(trigger);
    const dialog = await screen.findByRole("dialog", { name: "Send this brief?" });
    await waitFor(() => expect(dialog).toBeVisible());
    await expect(dialog).toHaveAccessibleDescription(/Everyone you invited/);

    // Focus stays inside, and returns to the trigger afterwards.
    const skip = screen.getByRole("button", { name: "Skip" });
    await waitFor(() => expect(skip).toHaveFocus());
    await userEvent.tab();
    await userEvent.tab();
    await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());

    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole("button", { name: "Confirm" }));
    await expect(onConfirm).toHaveBeenCalledOnce();
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  },
};

export const Warning: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent role="alertdialog">
        <DialogHeader status="warning">
          <DialogTitle>Close this brief?</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>People who have not answered yet will lose access to it.</DialogDescription>
        </DialogBody>
        <DialogFooter>
          <DialogClose
            render={
              <Button variant="text">
                Cancel
              </Button>
            }
          />
          <DialogClose render={<Button variant="warning">Proceed</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    const dialog = await screen.findByRole("alertdialog", { name: "Close this brief?" });
    await waitFor(() => expect(dialog).toBeVisible());
  },
};

export const Danger: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent role="alertdialog">
        <DialogHeader status="danger">
          <DialogTitle>Delete this brief?</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>The brief and its answers are removed for everyone.</DialogDescription>
        </DialogBody>
        <DialogFooter>
          <DialogClose
            render={
              <Button variant="text">
                Cancel
              </Button>
            }
          />
          <DialogClose render={<Button variant="destructive">Delete</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

const onCreate = fn();

/** Wrap the body and footer in one form, so that Enter in a field submits it. */
export const WithForm: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a brief</DialogTitle>
        </DialogHeader>
        <Form className="min-h-0 gap-0" onFormSubmit={(values) => onCreate(values)}>
          <DialogBody>
            <Field name="name">
              <FieldLabel>Name</FieldLabel>
              <Input required placeholder="Your brief name" />
            </Field>
          </DialogBody>
          <DialogFooter>
            <DialogClose
              render={
                <Button variant="text">
                  Cancel
                </Button>
              }
            />
            <Button type="submit">Create</Button>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    onCreate.mockClear();
    await userEvent.type(await screen.findByRole("textbox", { name: "Name" }), "Spring campaign{Enter}");
    await expect(onCreate).toHaveBeenCalledExactlyOnceWith({ name: "Spring campaign" });
  },
};

/** The Custom Modal from Figma. The rocket there is a picture, so an icon stands in for it. */
export const WithMedia: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogMedia className="bg-info">
          <div className="flex h-40 items-center justify-center text-white">
            <PaperPlaneTiltIcon size={72} />
          </div>
          <svg viewBox="0 0 800 60" className="block text-popover" fill="currentColor" aria-hidden>
            <path d="M0 0C130 80 280 50 440 32S690 72 800 34V60H0Z" />
          </svg>
        </DialogMedia>
        <DialogBody className="px-11">
          <DialogTitle className="text-center">New features for briflers</DialogTitle>
          <DialogDescription>Briefs are quicker to write and easier to share.</DialogDescription>
          <ul className="list-disc space-y-2 pl-6">
            <li>Start from a template.</li>
            <li>Invite people by e-mail.</li>
          </ul>
        </DialogBody>
        <DialogFooter className="justify-center">
          <DialogClose
            render={
              <Button variant="text">
                Skip
              </Button>
            }
          />
          <DialogClose render={<Button>Take tour</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

/** The title and buttons stay in place while the text scrolls. */
export const LongContent: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent className="max-w-120">
        <DialogHeader>
          <DialogTitle>Terms of use</DialogTitle>
        </DialogHeader>
        {/* A scrolling area without controls needs its own tab stop. */}
        {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
        <DialogBody tabIndex={0} role="region" aria-label="Terms">
          {Array.from({ length: 40 }, (_, index) => (
            <p key={index}>{index + 1}. Briefs belong to the people who write them.</p>
          ))}
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button>Accept</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    const accept = await screen.findByRole("button", { name: "Accept" });
    await expect(accept.getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight);
    const body = screen.getByRole("region", { name: "Terms" });
    await expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);
  },
};
