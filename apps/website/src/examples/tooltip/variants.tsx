import { ShareOneIcon } from "@brifl/icons";
import { Button, IconButton, Tooltip } from "@brifl/react";

export default function TooltipVariants() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Tooltip content="A tooltip provides simple explanations">
        <Button variant="secondary">Light</Button>
      </Tooltip>
      <Tooltip variant="dark" content="A tooltip provides simple explanations">
        <Button variant="secondary">Dark</Button>
      </Tooltip>
      {/* Screen readers do not read the tooltip, so the button needs its own label. */}
      <Tooltip variant="dark" content="Share results">
        <IconButton variant="secondary" aria-label="Share results">
          <ShareOneIcon />
        </IconButton>
      </Tooltip>
    </div>
  );
}
