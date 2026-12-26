import { Button } from "@brifl/react";

export default function ButtonVariants() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button>Create Brief</Button>
      <Button variant="secondary">Share Results</Button>
      <Button variant="text">Comment</Button>
    </div>
  );
}
