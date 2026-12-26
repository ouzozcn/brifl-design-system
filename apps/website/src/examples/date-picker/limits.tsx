import { DatePicker, Field, FieldDescription, FieldLabel } from "@brifl/react";

const isWeekend = (date: Date) => date.getDay() === 0 || date.getDay() === 6;

export default function WorkingDay() {
  return (
    <Field className="max-w-sm">
      <FieldLabel>Meeting</FieldLabel>
      <DatePicker
        min={new Date(2027, 0, 1)}
        max={new Date(2027, 11, 31)}
        isDateDisabled={isWeekend}
        className="w-full"
      />
      <FieldDescription>A working day in 2027.</FieldDescription>
    </Field>
  );
}
