import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fn, screen, userEvent, waitFor } from "storybook/test";

import { Approval, ApprovalDetails, type ApprovalProps, type ApprovalStatus } from ".";

const meta = {
  title: "AI products/Approval",
  component: Approval,
  subcomponents: { ApprovalDetails },
  args: {
    title: "Send the brief to Anna Berg?",
    approveLabel: "Send brief",
    rejectLabel: "Don’t send",
    onApprove: fn(),
    onReject: fn(),
    children: <ApprovalDetails items={[["To", "anna@studio-nord.example"], ["Attached", "Booking app brief.pdf"]]} />,
  },
  decorators: [
    (Story) => (
      <div className="w-120 max-w-full">
        <h3 className="sr-only">Assistant</h3>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Approval>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Starts the approved step after a moment, as a server would. */
function Answerable(args: ApprovalProps) {
  const [status, setStatus] = useState<ApprovalStatus>("pending");
  const [loading, setLoading] = useState(false);
  return (
    <>
      <Approval
        {...args}
        status={status}
        loading={loading}
        onApprove={() => {
          args.onApprove();
          setLoading(true);
          setTimeout(() => setStatus("approved"), 300);
        }}
        onReject={() => {
          args.onReject();
          setStatus("rejected");
        }}
      />
      <input aria-label="Message" className="mt-4 border border-input" />
    </>
  );
}

export const Default: Story = {
  render: (args) => <Answerable {...args} />,
  play: async ({ canvas, args }) => {
    const card = canvas.getByRole("group", { name: "Send the brief to Anna Berg?" });
    await waitFor(() =>
      expect(screen.getByText("Needs your approval: Send the brief to Anna Berg?")).toBeInTheDocument(),
    );
    await expect(card).not.toContainElement(document.activeElement as HTMLElement);
    await userEvent.click(canvas.getByRole("button", { name: "Send brief" }));
    await expect(args.onApprove).toHaveBeenCalledOnce();
    await expect(canvas.getByRole("button", { name: "Don’t send" })).toBeDisabled();
    await expect(await canvas.findByText("Approved")).toBeVisible();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
    await waitFor(() => expect(card).toHaveFocus());
  },
};

/** Someone who went on typing keeps the focus when the answer arrives. */
export const KeepsFocus: Story = {
  render: (args) => <Answerable {...args} />,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Send brief" }));
    const field = canvas.getByRole("textbox", { name: "Message" });
    await userEvent.click(field);
    await canvas.findByText("Approved");
    await expect(field).toHaveFocus();
  },
};

export const Risky: Story = {
  args: { risky: true, title: "Delete 14 old briefs?", approveLabel: "Delete briefs", rejectLabel: "Keep them" },
  render: (args) => <Answerable {...args} />,
  play: async ({ canvas, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Keep them" }));
    await expect(args.onReject).toHaveBeenCalledOnce();
    await expect(canvas.getByText("Rejected")).toBeVisible();
  },
};

export const Expired: Story = { args: { status: "expired", outcome: "Nobody answered in 24 hours." } };
