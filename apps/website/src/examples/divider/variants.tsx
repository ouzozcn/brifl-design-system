import { Divider } from "@brifl/react";

export default function DividerVariants() {
  return (
    <div className="flex max-w-md flex-col gap-8">
      <Divider />
      <Divider label="or" />
      <div className="flex h-6 items-center gap-4">
        Draft
        <Divider orientation="vertical" />5 responses
      </div>
    </div>
  );
}
