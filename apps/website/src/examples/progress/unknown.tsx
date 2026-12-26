import { Progress } from "@brifl/react";

export default function ProgressUnknown() {
  return <Progress aria-label="Connecting" value={null} className="max-w-125" />;
}
