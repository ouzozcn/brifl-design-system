import { CommentIcon, PlusIcon, ShareOneIcon } from "@brifl/icons";
import { Button } from "@brifl/react";

export default function ButtonsWithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button startIcon={<PlusIcon />}>Create Brief</Button>
      <Button variant="secondary" endIcon={<ShareOneIcon />}>
        Share Results
      </Button>
      <Button variant="text" startIcon={<CommentIcon />}>
        Comment
      </Button>
    </div>
  );
}
