import { Card, CardContent, Skeleton } from "@brifl/react";

export default function SkeletonCard() {
  return (
    <Card aria-busy className="w-55">
      <Skeleton shape="block" className="h-16 rounded-none" />
      <CardContent>
        <Skeleton className="w-3/4" />
        <Skeleton className="w-1/2" />
      </CardContent>
    </Card>
  );
}
