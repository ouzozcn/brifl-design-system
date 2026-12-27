import { ShareNetworkIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor } from "storybook/test";

import { Tooltip, TooltipProvider } from ".";
import { Button, IconButton } from "../button";

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  subcomponents: { TooltipProvider },
  args: {
    content: "A tooltip provides simple explanations",
    children: <Button variant="secondary">Hover me</Button>,
  },
  argTypes: { children: { control: false } },
  parameters: { docs: { story: { inline: false, height: "200px" } } },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Opens on hover and on keyboard focus. Escape closes it. */
export const Default: Story = {
  play: async () => {
    await userEvent.tab();
    const tooltip = await screen.findByText("A tooltip provides simple explanations");
    await waitFor(() => expect(tooltip).toBeVisible());
    await expect(tooltip.offsetHeight).toBe(30);
    await expect(document.activeElement).toHaveAccessibleDescription("A tooltip provides simple explanations");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(tooltip).not.toBeInTheDocument());
  },
};

export const Light: Story = { args: { variant: "light", defaultOpen: true } };

export const Sides: Story = {
  render: () => (
    <div className="grid gap-24 p-16 sm:grid-cols-2 sm:gap-x-100">
      {(["top", "bottom", "left", "right"] as const).map((side) => (
        <Tooltip key={side} side={side} content={`On the ${side}`} open>
          <Button variant="secondary">{side}</Button>
        </Tooltip>
      ))}
    </div>
  ),
};

/** An icon button still needs its own `aria-label`. The tooltip is only read after it. */
export const OnIconButton: Story = {
  args: {
    content: "Share results",
    children: (
      <IconButton variant="secondary" aria-label="Share results">
        <ShareNetworkIcon />
      </IconButton>
    ),
  },
};
