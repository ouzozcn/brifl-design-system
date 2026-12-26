import { Badge } from "@brifl/react";

export default function BadgeVariants() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <Badge count={5} />
      <Badge variant="primary" count={34} />
      <Badge variant="important" count={457} />
      <Badge variant="added" count={211} />
      <Badge variant="removed" count={45} />
      <Badge variant="added" count={1200} />
    </div>
  );
}
