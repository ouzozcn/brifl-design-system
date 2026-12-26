import { Empty } from "@brifl/react";

export default function EmptyVariants() {
  return (
    <div className="flex flex-wrap justify-center gap-12">
      <Empty>There is no data to show</Empty>
      <Empty variant="no-access">You do not have access</Empty>
      <Empty variant="missing">Some parts are missing</Empty>
    </div>
  );
}
