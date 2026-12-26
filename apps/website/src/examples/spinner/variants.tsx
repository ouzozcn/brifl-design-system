import { Spinner } from "@brifl/react";

export default function SpinnerVariants() {
  return (
    <div className="flex items-center gap-8">
      <Spinner size="sm" />
      <Spinner />
      <div className="flex rounded-md bg-brifl-secondary-7 p-6">
        <Spinner className="text-white" />
      </div>
    </div>
  );
}
