import { Checkbox, Field, FieldLabel } from "@brifl/react";

export default function CheckboxDemo() {
  return (
    <Field className="w-fit">
      <FieldLabel>
        <Checkbox defaultChecked /> Email me about new responses
      </FieldLabel>
    </Field>
  );
}
