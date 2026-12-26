import { Progress } from "@brifl/react";

export default function ProgressDemo() {
  return (
    <Progress aria-label="Upload" value={50} className="max-w-125">
      50%
    </Progress>
  );
}
