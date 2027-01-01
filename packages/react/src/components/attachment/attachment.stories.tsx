import { FilePdfIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent } from "storybook/test";

import { Attachment, AttachmentList } from ".";

const meta = {
  title: "AI products/Attachment",
  component: Attachment,
  subcomponents: { AttachmentList },
} satisfies Meta<typeof Attachment>;

export default meta;
type Story = StoryObj;

const onRemove = fn();

export const Default: Story = {
  render: () => (
    <AttachmentList>
      <Attachment name="Kick-off notes.pdf" detail="PDF, 1.2 MB" icon={<FilePdfIcon />} onRemove={onRemove} />
      <Attachment name="Logo sketches.png" detail="Uploading" status="uploading" />
      <Attachment name="Studio tour.mov" detail="Larger than 50 MB" status="error" />
    </AttachmentList>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
    await userEvent.click(canvas.getByRole("button", { name: "Remove Kick-off notes.pdf" }));
    await expect(onRemove).toHaveBeenCalledOnce();
  },
};
