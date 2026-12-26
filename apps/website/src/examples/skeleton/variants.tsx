import { Card, CardContent, Skeleton } from "@brifl/react";

export default function SkeletonVariants() {
  return (
    <div aria-busy className="flex flex-wrap items-start gap-12">
      <div className="flex w-72 items-center gap-4">
        <Skeleton shape="circle" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="w-3/4" />
          <Skeleton className="w-1/2" />
        </div>
      </div>
      <Card className="w-55">
        <Skeleton shape="block" className="h-16 rounded-none" />
        <CardContent>
          <Skeleton className="w-3/4" />
          <Skeleton className="w-1/2" />
        </CardContent>
      </Card>
    </div>
  );
}
