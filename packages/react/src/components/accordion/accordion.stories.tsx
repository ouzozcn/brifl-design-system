import { BellIcon, UserIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor } from "storybook/test";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from ".";

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  subcomponents: { AccordionItem, AccordionTrigger, AccordionContent },
  decorators: [
    (Story) => (
      <div className="w-120">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj;

/** New in code: Figma has no Accordion page. */
export const Default: Story = {
  render: () => (
    <Accordion defaultValue={["invite"]}>
      <AccordionItem value="invite">
        <AccordionTrigger>Who can answer a brief?</AccordionTrigger>
        <AccordionContent>Everyone you invite by e-mail. They do not need an account.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="edit">
        <AccordionTrigger>Can I change a brief after I send it?</AccordionTrigger>
        <AccordionContent>Yes. People who have answered already get a message about the change.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="export">
        <AccordionTrigger>Can I export the answers?</AccordionTrigger>
        <AccordionContent>You can download them as a PDF or a spreadsheet.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvas }) => {
    const first = canvas.getByRole("button", { name: "Who can answer a brief?" });
    const second = canvas.getByRole("button", { name: "Can I change a brief after I send it?" });
    await expect(canvas.getAllByRole("heading", { level: 3 })).toHaveLength(3);
    await expect(first).toHaveAttribute("aria-expanded", "true");
    // Only one part is open at a time.
    await userEvent.click(second);
    await expect(await canvas.findByText(/get a message about the change/)).toBeVisible();
    await waitFor(() => expect(canvas.queryByText(/do not need an account/)).not.toBeInTheDocument());
    await userEvent.keyboard("{Enter}");
    await expect(second).toHaveAttribute("aria-expanded", "false");
  },
};

export const MultipleWithIcons: Story = {
  render: () => (
    <Accordion multiple defaultValue={["profile"]}>
      <AccordionItem value="profile">
        <AccordionTrigger headingLevel={2} startIcon={<UserIcon />}>
          Profile
        </AccordionTrigger>
        <AccordionContent>Your name, picture and language.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="notifications">
        <AccordionTrigger headingLevel={2} startIcon={<BellIcon />}>
          Notifications
        </AccordionTrigger>
        <AccordionContent>What you get an e-mail about.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="billing" disabled>
        <AccordionTrigger headingLevel={2}>Billing</AccordionTrigger>
        <AccordionContent>Only the owner of the team can see this.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("heading", { level: 2 })).toHaveLength(3);
    await userEvent.click(canvas.getByRole("button", { name: "Notifications" }));
    await expect(await canvas.findByText(/get an e-mail about/)).toBeVisible();
    await expect(canvas.getByText(/picture and language/)).toBeVisible();
    await userEvent.click(canvas.getByText("Billing"), { pointerEventsCheck: 0 });
    await expect(canvas.queryByText(/owner of the team/)).not.toBeInTheDocument();
  },
};
