import { Field, FieldItem, FieldLabel, Radio, RadioGroup } from "@brifl/react";

export default function RadioDemo() {
  return (
    <Field className="w-fit">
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
      </RadioGroup>
    </Field>
  );
}
