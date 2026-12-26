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
  ModalTitle,
  ModalTrigger,
} from ".";
import { Button } from "../button";

const meta = {
  title: "Components/Modal",
  component: Modal,
  subcomponents: {
    ModalTrigger,
    ModalContent,
    ModalHeader,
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
