import { Field, FieldDescription, FieldLabel, Input } from "@brifl/react";

export default function FormDemo() {
  return (
    <Field className="max-w-sm">
      <FieldLabel>Brief name</FieldLabel>
      <Input placeholder="Creative campaign" />
      <FieldDescription>People you share the brief with see this name.</FieldDescription>
    </Field>
  );
}
