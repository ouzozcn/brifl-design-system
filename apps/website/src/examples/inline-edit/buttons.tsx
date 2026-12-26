import { InlineEdit } from "@brifl/react";

export default function InlineEditWithoutButtons() {
  return <InlineEdit className="max-w-sm" aria-label="Brief name" buttons={false} placeholder="Name this brief" />;
}
