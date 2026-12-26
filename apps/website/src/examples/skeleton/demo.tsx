import { Skeleton } from "@brifl/react";

export default function SkeletonDemo() {
  return (
    <div aria-busy className="flex w-full max-w-72 items-center gap-4">
      <Skeleton shape="circle" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="w-3/4" />
        <Skeleton className="w-1/2" />
      </div>
    </div>
  );
}
