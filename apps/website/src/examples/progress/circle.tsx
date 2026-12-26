import { ProgressCircle } from "@brifl/react";

export default function Circles() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <ProgressCircle aria-label="Upload" value={50} />
      <ProgressCircle aria-label="Finished upload" value={100} status="success" />
      <ProgressCircle aria-label="Failed upload" value={50} status="failure" />
      <ProgressCircle aria-label="Small upload" value={25} className="size-16 text-sm" />
    </div>
  );
}
