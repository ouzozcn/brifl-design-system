import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { AgentStep, AgentStepList, AgentSteps } from ".";

const meta = {
  title: "AI products/Agent Steps",
  component: AgentSteps,
  subcomponents: { AgentStepList, AgentStep },
  decorators: [
    (Story) => (
      <div className="w-120 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AgentSteps>;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <AgentSteps status="running" title="Comparing earlier projects" detail="2 of 3">
      <AgentStepList>
        <AgentStep title="Read the kick-off notes" detail="4 pages" />
        <AgentStep title="Looking at the budgets" status="running" />
        <AgentStep title="Write the brief" status="waiting" />
      </AgentStepList>
    </AgentSteps>
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("button", { name: /^In progress: Comparing earlier projects/ });
    await expect(canvas.queryByRole("list")).not.toBeInTheDocument();
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    const steps = canvas.getAllByRole("listitem");
    await expect(steps[0]).toHaveTextContent("Done: Read the kick-off notes");
    await expect(steps[2]).toHaveTextContent("Not started: Write the brief");
  },
};

export const WithError: Story = {
  render: () => (
    <AgentSteps defaultOpen status="error" title="Could not open the budget" detail="8 s">
      <AgentStepList>
        <AgentStep title="Read the kick-off notes">Found the launch date and two contacts.</AgentStep>
        <AgentStep title="Open Budgets 2026" status="error">
          You do not have access to this file.
        </AgentStep>
        <AgentStep title="Write the brief" status="skipped" />
      </AgentStepList>
    </AgentSteps>
  ),
};
