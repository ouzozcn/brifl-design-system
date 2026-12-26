import { Progress } from "@brifl/react";

export default function ProgressStatus() {
  return (
    <div className="flex w-full max-w-125 flex-col gap-6">
      <Progress aria-label="First upload" value={100} status="success" />
      <Progress aria-label="Second upload" value={73} status="failure" />
    </div>
  );
}
