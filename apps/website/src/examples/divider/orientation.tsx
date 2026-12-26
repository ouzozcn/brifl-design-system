import { Divider } from "@brifl/react";

export default function DividerOrientation() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      Creative campaign brief
      <Divider />
      <div className="flex h-6 items-center gap-4">
        Draft
        <Divider orientation="vertical" />5 responses
      </div>
    </div>
  );
}
