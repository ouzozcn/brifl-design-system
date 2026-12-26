import { StatusTag } from "@brifl/react";

export default function StatusTags() {
  return (
    <div className="flex flex-wrap gap-4">
      <StatusTag status="success">Success</StatusTag>
      <StatusTag status="processing">Processing</StatusTag>
      <StatusTag status="error">Error</StatusTag>
      <StatusTag status="warning">Warning</StatusTag>
      <StatusTag status="waiting">Waiting</StatusTag>
    </div>
  );
}
