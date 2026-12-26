import { Field, FieldLabel, Switch } from "@brifl/react";

export default function ToggleStates() {
  return (
    <div className="flex flex-col gap-6">
      <Field>
        <FieldLabel>
          <Switch /> Required
        </FieldLabel>
      </Field>
      <Field>
        <FieldLabel>
          <Switch defaultChecked /> Allow file uploads
        </FieldLabel>
      </Field>
      <Field disabled>
        <FieldLabel>
          <Switch /> Not available
        </FieldLabel>
      </Field>
      <Field disabled>
        <FieldLabel>
          <Switch defaultChecked /> Always on
        </FieldLabel>
      </Field>
    </div>
  );
}
