import { DatePicker, Field, FieldLabel, TimePicker } from "@brifl/react";

export default function MeetingTime() {
  return (
    <div className="flex flex-wrap gap-4">
      <Field>
        <FieldLabel>Day</FieldLabel>
        <DatePicker />
      </Field>
      <Field>
        <FieldLabel>Time</FieldLabel>
        <TimePicker />
      </Field>
    </div>
  );
}
