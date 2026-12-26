import { Tag } from "@brifl/react";

export default function TagVariants() {
  return (
    <div className="flex flex-wrap gap-4">
      <Tag>This is a regular tag</Tag>
      <Tag href="https://base-ui.com">This is a link tag</Tag>
    </div>
  );
}
