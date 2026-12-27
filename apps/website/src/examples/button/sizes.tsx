import { Button } from "@brifl/react";

export default function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button size="lg">Create Brief</Button>
      <Button>Create Brief</Button>
      <Button size="sm">Create Brief</Button>
    </div>
  );
}
