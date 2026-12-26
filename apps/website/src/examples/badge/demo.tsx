import { Badge } from "@brifl/react";

export default function BadgeDemo() {
  return (
    <div className="flex items-center gap-2">
      Unread comments
      <Badge variant="important" count={12} />
    </div>
  );
}
