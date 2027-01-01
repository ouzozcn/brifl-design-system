import { AgentStep, AgentStepList, AgentSteps } from "@brifl/react";

export default function AgentStepsError() {
  return (
    <AgentSteps className="max-w-120" defaultOpen status="error" title="Could not open the budget" detail="8 s">
      <AgentStepList>
        <AgentStep title="Read the kick-off notes" detail="4 pages">
          Found the audience, the launch date and two contacts.
        </AgentStep>
        <AgentStep title="Open Budgets 2026" status="error">
          You do not have access to this file. Ask its owner, or attach a copy.
        </AgentStep>
        <AgentStep title="Write the brief" status="skipped" />
      </AgentStepList>
    </AgentSteps>
  );
}
