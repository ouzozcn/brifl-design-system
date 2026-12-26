import { CommentIcon, PlusIcon, ShareOneIcon } from "@brifl/icons";
import { IconButton } from "@brifl/react";

export default function IconButtons() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <IconButton aria-label="Create Brief">
        <PlusIcon />
      </IconButton>
      <IconButton variant="secondary" aria-label="Share Results">
        <ShareOneIcon />
      </IconButton>
      <IconButton variant="text" aria-label="Comment">
        <CommentIcon />
      </IconButton>
      <IconButton size="sm" aria-label="Create Brief">
        <PlusIcon />
      </IconButton>
    </div>
  );
}
