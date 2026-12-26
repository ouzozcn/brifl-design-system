import { Button, Tooltip } from "@brifl/react";

export default function TooltipDemo() {
  return (
    <Tooltip content="Everyone with the link can answer">
      <Button variant="secondary">Share Results</Button>
    </Tooltip>
  );
}
