import { Meter } from "@brifl/react";

export default function MeterDemo() {
  return (
    <Meter className="max-w-80" label="Storage" value={4.2} max={10} aria-valuetext="4.2 of 10 GB">
      4.2 of 10 GB
    </Meter>
  );
}
