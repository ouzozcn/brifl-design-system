import { Meter } from "@brifl/react";

export default function MeterWithoutLabel() {
  return <Meter className="max-w-80" aria-label="Match with your brief" value={64} />;
}
