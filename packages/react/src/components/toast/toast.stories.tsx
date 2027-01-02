import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, userEvent, waitFor, within } from "storybook/test";

import { toast, Toaster } from ".";
import { Button } from "../button";
import { Dialog, DialogBody, DialogContent, DialogHeader, DialogTitle } from "../dialog";

const meta = {
  title: "Components/Toast",
  component: Toaster,
  parameters: { docs: { story: { inline: false, height: "320px" } } },
  // The messages are kept outside React, so they would stay for the next story.
  beforeEach: () => () => toast.close(),
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

const getToasts = () => [...document.querySelectorAll<HTMLElement>("[data-slot=toast]")];
const findToast = async (text: string) => {
  const title = await waitFor(() => {
    const found = getToasts().find((item) => item.textContent.includes(text));
    if (!found) throw new Error(`No toast says ${text}`);
    return found;
  });
  await waitFor(() => expect(title).toBeVisible());
  return title;
};

const onUndo = fn();

/** New in code: Figma has no Toast page. It has the box of a popover and the icons of a Banner. */
export const Default: Story = {
  render: (args) => (
    <>
      <Button onClick={() => toast.success("Brief sent", { description: "12 people got an e-mail." })}>Send</Button>
      <Button onClick={() => toast("Brief archived", { action: { label: "Undo", onClick: onUndo } })}>Archive</Button>
      <Toaster {...args} />
    </>
  ),
  play: async ({ canvas }) => {
    onUndo.mockClear();
    await userEvent.click(canvas.getByRole("button", { name: "Send" }));
    const sent = await findToast("Brief sent");
    await expect(sent).toHaveAttribute("data-status", "success");
    await expect(screen.getByRole("region", { name: "Notifications" })).toContainElement(sent);

    await userEvent.click(canvas.getByRole("button", { name: "Archive" }));
    const archived = await findToast("Brief archived");
    await userEvent.click(within(archived).getByRole("button", { name: "Undo" }));
    await expect(onUndo).toHaveBeenCalledOnce();
    await waitFor(() => expect(archived).not.toBeInTheDocument());

    await userEvent.click(within(sent).getByRole("button", { name: "Close" }));
    await waitFor(() => expect(getToasts()).toHaveLength(0));
  },
};

export const Statuses: Story = {
  args: { limit: 6 },
  render: (args) => (
    <>
      <Button
        onClick={() => {
          toast("Link copied", { timeout: 0 });
          toast.success("Brief sent", { timeout: 0 });
          toast.info("A new version is ready", { timeout: 0 });
          toast.warning("You are offline", { timeout: 0 });
          toast.error("The brief was not sent", { description: "Check your connection and try again." });
        }}
      >
        Show all
      </Button>
      <Toaster {...args} />
    </>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show all" }));
    await findToast("The brief was not sent");
    // An error interrupts a screen reader.
    await expect(screen.getByRole("alert")).toHaveTextContent("The brief was not sent");
    // With the keyboard on them, they open into a column without overlaps.
    await userEvent.keyboard("{F6}");
    await waitFor(() => {
      const boxes = getToasts().map((item) => item.getBoundingClientRect());
      expect(boxes).toHaveLength(5);
      for (const [index, box] of boxes.slice(1).entries()) expect(box.bottom).toBeLessThan(boxes[index]!.top);
    });
  },
};

export const AtTheTop: Story = {
  args: { position: "top-center" },
  render: (args) => (
    <>
      <Button
        onClick={() => {
          toast("First");
          toast("Second");
        }}
      >
        Show two
      </Button>
      <Toaster {...args} />
    </>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show two" }));
    const second = await findToast("Second");
    await waitFor(() => expect(second.getBoundingClientRect().top).toBeCloseTo(24, 0));
    // The older one shows its edge on the side of the page's middle.
    const first = await findToast("First");
    await waitFor(() =>
      expect(first.getBoundingClientRect().bottom).toBeCloseTo(second.getBoundingClientRect().bottom + 12, 0),
    );
  },
};

let finish: (value: number) => void;
let fail: (error: Error) => void;

export const FollowsAPromise: Story = {
  render: (args) => (
    <>
      <Button
        onClick={() => {
          const upload = new Promise<number>((resolve, reject) => {
            finish = resolve;
            fail = reject;
          });
          toast
            .promise(upload, {
              loading: "Uploading…",
              success: (count) => ({ title: `${count} files uploaded`, timeout: 200 }),
              error: "The upload failed",
            })
            .catch(() => {});
        }}
      >
        Upload
      </Button>
      <Toaster {...args} />
    </>
  ),
  play: async ({ canvas }) => {
    const upload = canvas.getByRole("button", { name: "Upload" });
    await userEvent.click(upload);
    await expect(await findToast("Uploading…")).toHaveAttribute("data-status", "loading");
    finish(3);
    await expect(await findToast("3 files uploaded")).toHaveAttribute("data-status", "success");

    await userEvent.click(upload);
    await findToast("Uploading…");
    fail(new Error("Offline"));
    await expect(await findToast("The upload failed")).toHaveAttribute("data-status", "error");
  },
};

/** Toasts show above an open dialog, and closing one leaves the dialog open. */
export const AboveADialog: Story = {
  render: (args) => (
    <>
      <Dialog defaultOpen>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Share this brief</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <Button onClick={() => toast.success("Link copied")}>Copy link</Button>
          </DialogBody>
        </DialogContent>
      </Dialog>
      <Toaster {...args} />
    </>
  ),
  play: async () => {
    const dialog = await screen.findByRole("dialog", { name: "Share this brief" });
    await userEvent.click(await screen.findByRole("button", { name: "Copy link" }));
    const item = await findToast("Link copied");
    await waitFor(() => {
      const { left, top, width, height } = item.getBoundingClientRect();
      expect(item).toContainElement(document.elementFromPoint(left + width / 2, top + height / 2) as HTMLElement);
    });
    await userEvent.click(item.querySelector("[data-slot=toast-close]")!);
    await waitFor(() => expect(item).not.toBeInTheDocument());
    await expect(dialog).toBeVisible();
  },
};
