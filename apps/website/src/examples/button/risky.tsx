import { Button } from "@brifl/react";

export default function RiskyButtons() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button variant="warning">Proceed</Button>
      <Button variant="destructive">Delete</Button>
    </div>
  );
}
