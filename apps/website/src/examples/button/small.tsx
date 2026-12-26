import { PlusIcon } from "@brifl/icons";
import { Button, IconButton } from "@brifl/react";

export default function SmallButtons() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button size="sm">Create Brief</Button>
      <Button size="sm" variant="secondary">
        Share Results
      </Button>
      <Button size="sm" variant="text">
        Comment
      </Button>
      <Button size="sm" startIcon={<PlusIcon />}>
        Create Brief
      </Button>
      <IconButton size="sm" aria-label="Create Brief">
        <PlusIcon />
      </IconButton>
    </div>
  );
}
