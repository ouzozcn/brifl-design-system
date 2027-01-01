import { AgentStep, AgentStepList, Card, CardContent, CardTitle } from "@brifl/react";

export default function AgentStepsPlan() {
  return (
    <Card className="w-full max-w-120">
      <CardContent className="gap-4">
        <CardTitle>Plan for this week</CardTitle>
        <AgentStepList>
          <AgentStep title="Write the brief" />
          <AgentStep title="Waiting for the client to approve it" status="running" />
          <AgentStep title="Book the designers" status="waiting" />
          <AgentStep title="Plan the kick-off" status="waiting" />
        </AgentStepList>
      </CardContent>
    </Card>
  );
}
