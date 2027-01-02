import { Separator } from "@brifl/react";

export default function SeparatorOrientation() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      Creative campaign brief
      <Separator />
      <div className="flex h-6 items-center gap-4">
        Draft
        <Separator orientation="vertical" />5 responses
      </div>
    </div>
  );
}
