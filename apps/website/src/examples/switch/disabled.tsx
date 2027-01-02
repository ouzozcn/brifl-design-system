import { Field, FieldLabel, Switch } from "@brifl/react";

export default function DisabledSwitchs() {
  return (
    <div className="flex flex-col gap-6">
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
