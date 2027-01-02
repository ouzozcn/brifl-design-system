import { Meter } from "@brifl/react";

export default function MeterStatuses() {
  return (
    <div className="flex w-full max-w-80 flex-col gap-6">
      <Meter label="Password" value={100} status="success" aria-valuetext="Strong">
        Strong
      </Meter>
      <Meter label="Storage" value={8.5} max={10} status="warning" aria-valuetext="8.5 of 10 GB, almost full">
        8.5 of 10 GB, almost full
      </Meter>
      <Meter label="Seats" value={25} max={25} status="danger" aria-valuetext="25 of 25, none left">
        25 of 25, none left
      </Meter>
    </div>
  );
}
