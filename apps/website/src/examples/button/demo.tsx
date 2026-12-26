import { Button } from "@brifl/react";
import { PlusIcon } from "@phosphor-icons/react";

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button startIcon={<PlusIcon />}>Create Brief</Button>
      <Button variant="secondary">Share Results</Button>
    </div>
  );
}
