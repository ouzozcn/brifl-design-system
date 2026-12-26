import { Field, FieldItem, FieldLabel, Radio, RadioGroup } from "@brifl/react";

export default function DisabledRadio() {
  return (
    <Field className="w-fit">
      <RadioGroup aria-label="Plan" defaultValue="team">
        <FieldItem>
          <FieldLabel>
            <Radio value="team" /> Team
          </FieldLabel>
        </FieldItem>
        <FieldItem disabled>
          <FieldLabel>
            <Radio value="company" /> Company, not available yet
          </FieldLabel>
        </FieldItem>
      </RadioGroup>
    </Field>
  );
}
