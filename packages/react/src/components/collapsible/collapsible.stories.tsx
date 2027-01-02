import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor } from "storybook/test";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from ".";
import { Button } from "../button";
import { Field, FieldLabel } from "../field";
import { Input } from "../input";

const meta = {
  title: "Components/Collapsible",
  component: Collapsible,
  subcomponents: { CollapsibleTrigger, CollapsibleContent },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Collapsible>;

export default meta;
type Story = StoryObj;

/** New in code: Figma has no Collapsible page. */
export const Default: Story = {
  render: () => (
    <Collapsible>
      <CollapsibleTrigger>Advanced settings</CollapsibleTrigger>
      <CollapsibleContent>
        <Field name="address">
          <FieldLabel>Web address</FieldLabel>
          <Input placeholder="spring-campaign" />
        </Field>
      </CollapsibleContent>
    </Collapsible>
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("button", { name: "Advanced settings" });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await expect(await canvas.findByRole("textbox", { name: "Web address" })).toBeVisible();
    await userEvent.click(trigger);
    await waitFor(() => expect(canvas.queryByRole("textbox")).not.toBeInTheDocument());
  },
};

export const WithButton: Story = {
  render: () => (
    <Collapsible defaultOpen>
      <CollapsibleTrigger render={<Button variant="secondary">Details</Button>} />
      <CollapsibleContent>Sent to 12 people on 4 January.</CollapsibleContent>
    </Collapsible>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Sent to 12 people/)).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Details" }));
    await waitFor(() => expect(canvas.queryByText(/Sent to 12 people/)).not.toBeInTheDocument());
  },
};
