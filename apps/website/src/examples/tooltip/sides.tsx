import { Button, Tooltip } from "@brifl/react";

export default function TooltipSides() {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {(["bottom", "top", "left", "right"] as const).map((side) => (
        <Tooltip key={side} side={side} variant="dark" content={`Opens on the ${side}`}>
          <Button variant="secondary" className="capitalize">
            {side}
          </Button>
        </Tooltip>
      ))}
    </div>
  );
}
