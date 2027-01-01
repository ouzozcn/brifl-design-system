import { AgentStep, AgentStepList, AgentSteps } from "@brifl/react";

export default function AgentStepsDemo() {
  return (
    <AgentSteps className="max-w-120" status="running" title="Comparing earlier projects" detail="2 of 3">
      <AgentStepList>
        <AgentStep title="Read the kick-off notes" detail="4 pages" />
        <AgentStep title="Comparing earlier projects" status="running" />
        <AgentStep title="Write the brief" status="waiting" />
      </AgentStepList>
    </AgentSteps>
  );
}
