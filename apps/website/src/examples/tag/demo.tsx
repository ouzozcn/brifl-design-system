import { StatusTag, Tag } from "@brifl/react";

export default function TagDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Tag>Branding</Tag>
      <Tag color="brand">Mobile</Tag>
      <StatusTag status="success">Approved</StatusTag>
    </div>
  );
}
