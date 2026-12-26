import { Spinner } from "@brifl/react";

export default function SpinnerSizes() {
  return (
    <div className="flex items-center gap-8">
      <Spinner size="sm" />
      <Spinner />
    </div>
  );
}
