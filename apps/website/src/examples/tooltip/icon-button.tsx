import { ShareOneIcon } from "@brifl/icons";
import { IconButton, Tooltip } from "@brifl/react";

export default function IconButtonTooltip() {
  return (
    <Tooltip variant="dark" content="Share results">
      {/* Screen readers do not read the tooltip, so the button needs its own label. */}
      <IconButton variant="secondary" aria-label="Share results">
        <ShareOneIcon />
      </IconButton>
    </Tooltip>
  );
}
