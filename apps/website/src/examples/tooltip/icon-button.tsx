import { IconButton, Tooltip } from "@brifl/react";
import { ShareNetworkIcon } from "@phosphor-icons/react";

export default function IconButtonTooltip() {
  return (
    <Tooltip variant="dark" content="Share results">
      {/* Screen readers do not read the tooltip, so the button needs its own label. */}
      <IconButton variant="secondary" aria-label="Share results">
        <ShareNetworkIcon />
      </IconButton>
    </Tooltip>
  );
}
