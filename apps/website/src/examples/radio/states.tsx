import { Field, FieldItem, FieldLabel, Radio, RadioGroup } from "@brifl/react";

export default function RadioStates() {
  return (
    <Field>
      <RadioGroup aria-label="Plan" defaultValue="free">
        <FieldItem>
          <FieldLabel>
            <Radio value="free" /> Free
          </FieldLabel>
        </FieldItem>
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
