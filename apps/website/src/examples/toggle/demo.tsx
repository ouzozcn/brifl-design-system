import { Field, FieldLabel, Switch } from "@brifl/react";

export default function ToggleDemo() {
  return (
    <Field className="w-fit">
      <FieldLabel>
        <Switch defaultChecked /> Allow file uploads
      </FieldLabel>
    </Field>
  );
}
