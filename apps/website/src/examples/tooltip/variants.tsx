import { Button, Tooltip } from "@brifl/react";

export default function TooltipVariants() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Tooltip content="A tooltip provides simple explanations">
        <Button variant="secondary">Dark</Button>
      </Tooltip>
      <Tooltip variant="light" content="A tooltip provides simple explanations">
        <Button variant="secondary">Light</Button>
      </Tooltip>
    </div>
  );
}
