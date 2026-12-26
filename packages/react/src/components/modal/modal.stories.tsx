import { PaperPlaneTiltIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, userEvent, waitFor } from "storybook/test";

import {
  Modal,
  ModalBody,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalMedia,
  ModalTitle,
  ModalTrigger,
} from ".";
import { Button } from "../button";
import { Field, FieldLabel, Form } from "../field";
import { Input } from "../input";

const meta = {
  title: "Components/Modal",
  component: Modal,
  subcomponents: {
    ModalTrigger,
    ModalContent,
    ModalHeader,
    ModalMedia,
    ModalTitle,
    ModalBody,
    ModalDescription,
    ModalFooter,
    ModalClose,
  },
  parameters: { docs: { story: { inline: false, height: "420px" } } },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

const onConfirm = fn();

export const Default: Story = {
  render: () => (
    <Modal>
      <ModalTrigger render={<Button>Send brief</Button>} />
      <ModalContent>
        <ModalHeader>
          <ModalTitle>Send this brief?</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <ModalDescription>
            Everyone you invited gets an e-mail with a link to the brief. They can answer until Friday.
          </ModalDescription>
          <p>You can still change the questions after you send it.</p>
        </ModalBody>
        <ModalFooter>
          <ModalClose
            render={
              <Button variant="text" className="text-muted-foreground">
                Skip
              </Button>
            }
          />
          <ModalClose render={<Button onClick={onConfirm}>Confirm</Button>} />
        </ModalFooter>
      </ModalContent>
    </Modal>
  ),
  play: async ({ canvas }) => {
    onConfirm.mockClear();
    const trigger = canvas.getByRole("button", { name: "Send brief" });
    await userEvent.click(trigger);
    const modal = await screen.findByRole("dialog", { name: "Send this brief?" });
    await waitFor(() => expect(modal).toBeVisible());
    await expect(modal).toHaveAccessibleDescription(/Everyone you invited/);

    // Focus stays inside, and returns to the trigger afterwards.
    const skip = screen.getByRole("button", { name: "Skip" });
    await waitFor(() => expect(skip).toHaveFocus());
    await userEvent.tab();
    await userEvent.tab();
    await waitFor(() => expect(modal).toContainElement(document.activeElement as HTMLElement));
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
    <Modal defaultOpen>
      <ModalContent role="alertdialog">
        <ModalHeader status="warning">
          <ModalTitle>Close this brief?</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <ModalDescription>People who have not answered yet will lose access to it.</ModalDescription>
        </ModalBody>
        <ModalFooter>
          <ModalClose
            render={
              <Button variant="text" className="text-muted-foreground">
                Cancel
              </Button>
            }
          />
          <ModalClose render={<Button variant="warning">Proceed</Button>} />
        </ModalFooter>
      </ModalContent>
    </Modal>
  ),
  play: async () => {
    const modal = await screen.findByRole("alertdialog", { name: "Close this brief?" });
    await waitFor(() => expect(modal).toBeVisible());
  },
};

/** The Delete button is a darker red than in Figma, so that its label is readable. */
export const Danger: Story = {
  render: () => (
    <Modal defaultOpen>
      <ModalContent role="alertdialog">
        <ModalHeader status="danger">
          <ModalTitle>Delete this brief?</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <ModalDescription>The brief and its answers are removed for everyone.</ModalDescription>
        </ModalBody>
        <ModalFooter>
          <ModalClose
            render={
              <Button variant="text" className="text-muted-foreground">
                Cancel
              </Button>
            }
          />
          <ModalClose render={<Button variant="destructive">Delete</Button>} />
        </ModalFooter>
      </ModalContent>
    </Modal>
  ),
};

const onCreate = fn();

/** Wrap the body and footer in one form, so that Enter in a field submits it. */
export const WithForm: Story = {
  render: () => (
    <Modal defaultOpen>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>Create a brief</ModalTitle>
        </ModalHeader>
        <Form className="min-h-0 gap-0" onFormSubmit={(values) => onCreate(values)}>
          <ModalBody>
            <Field name="name">
              <FieldLabel>Name</FieldLabel>
              <Input required placeholder="Your brief name" />
            </Field>
          </ModalBody>
          <ModalFooter>
            <ModalClose
              render={
                <Button variant="text" className="text-muted-foreground">
                  Cancel
                </Button>
              }
            />
            <Button type="submit">Create</Button>
          </ModalFooter>
        </Form>
      </ModalContent>
    </Modal>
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
    <Modal defaultOpen>
      <ModalContent>
        <ModalMedia className="bg-info">
          <div className="flex h-40 items-center justify-center text-white">
            <PaperPlaneTiltIcon size={72} />
          </div>
          <svg viewBox="0 0 800 60" className="block text-popover" fill="currentColor" aria-hidden>
            <path d="M0 0C130 80 280 50 440 32S690 72 800 34V60H0Z" />
          </svg>
        </ModalMedia>
        <ModalBody className="px-11">
          <ModalTitle className="text-center">New features for briflers</ModalTitle>
          <ModalDescription>Briefs are quicker to write and easier to share.</ModalDescription>
          <ul className="list-disc space-y-2 pl-6">
            <li>Start from a template.</li>
            <li>Invite people by e-mail.</li>
          </ul>
        </ModalBody>
        <ModalFooter className="justify-center">
          <ModalClose
            render={
              <Button variant="text" className="text-muted-foreground">
                Skip
              </Button>
            }
          />
          <ModalClose render={<Button>Take tour</Button>} />
        </ModalFooter>
      </ModalContent>
    </Modal>
  ),
};

/** The title and buttons stay in place while the text scrolls. */
export const LongContent: Story = {
  render: () => (
    <Modal defaultOpen>
      <ModalContent className="max-w-120">
        <ModalHeader>
          <ModalTitle>Terms of use</ModalTitle>
        </ModalHeader>
        {/* A scrolling area without controls needs its own tab stop. */}
        {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
        <ModalBody tabIndex={0} role="region" aria-label="Terms">
          {Array.from({ length: 40 }, (_, index) => (
            <p key={index}>{index + 1}. Briefs belong to the people who write them.</p>
          ))}
        </ModalBody>
        <ModalFooter>
          <ModalClose render={<Button>Accept</Button>} />
        </ModalFooter>
      </ModalContent>
    </Modal>
  ),
  play: async () => {
    const accept = await screen.findByRole("button", { name: "Accept" });
    await expect(accept.getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight);
    const body = screen.getByRole("region", { name: "Terms" });
    await expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);
  },
};
