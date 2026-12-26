import { CommentIcon, PlusIcon, ShareOneIcon } from "@brifl/icons";
import { Button, IconButton } from "@brifl/react";

export default function ButtonVariants() {
  return (
    <div className="grid min-w-140 grid-cols-3 items-center justify-items-center gap-8">
      <Button>Create Brief</Button>
      <Button variant="secondary">Share Results</Button>
      <Button variant="text">Comment</Button>

      <Button disabled>Create Brief</Button>
      <Button disabled variant="secondary">
        Share Results
      </Button>
      <Button disabled variant="text">
        Comment
      </Button>

      <Button startIcon={<PlusIcon />}>Create Brief</Button>
      <Button variant="secondary" startIcon={<ShareOneIcon />}>
        Share Results
      </Button>
      <Button variant="text" startIcon={<CommentIcon />}>
        Comment
      </Button>

      <Button endIcon={<PlusIcon />}>Create Brief</Button>
      <Button variant="secondary" endIcon={<ShareOneIcon />}>
        Share Results
      </Button>
      <Button variant="text" endIcon={<CommentIcon />}>
        Comment
      </Button>

      <IconButton aria-label="Create Brief">
        <PlusIcon />
      </IconButton>
      <IconButton variant="secondary" aria-label="Share Results">
        <ShareOneIcon />
      </IconButton>
      <IconButton variant="text" aria-label="Comment">
        <CommentIcon />
      </IconButton>
    </div>
  );
}
