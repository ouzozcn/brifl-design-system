import { Calendar } from "@brifl/react";

export default function InlineCalendar() {
  return (
    <Calendar
      mode="range"
      defaultValue={{ from: new Date(2021, 11, 6), to: new Date(2021, 11, 21) }}
      className="rounded-md border border-border p-1.5"
    />
  );
}
