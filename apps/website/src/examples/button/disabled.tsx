import { Button } from "@brifl/react";

export default function DisabledButtons() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button disabled>Create Brief</Button>
      <Button disabled variant="secondary">
        Share Results
      </Button>
      <Button disabled variant="text">
        Comment
      </Button>
    </div>
  );
}
