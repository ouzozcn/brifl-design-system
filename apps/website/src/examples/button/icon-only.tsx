import { IconButton } from "@brifl/react";
import { ChatDotsIcon, PlusIcon, ShareNetworkIcon } from "@phosphor-icons/react";

export default function IconButtons() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <IconButton aria-label="Create Brief">
        <PlusIcon />
      </IconButton>
      <IconButton variant="secondary" aria-label="Share Results">
        <ShareNetworkIcon />
      </IconButton>
      <IconButton variant="text" aria-label="Comment">
        <ChatDotsIcon />
      </IconButton>
      <IconButton size="sm" aria-label="Create Brief">
        <PlusIcon />
      </IconButton>
    </div>
  );
}
