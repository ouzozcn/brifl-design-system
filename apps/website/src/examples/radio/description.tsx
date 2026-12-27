import { Field, FieldDescription, FieldItem, FieldLabel, Radio, RadioGroup } from "@brifl/react";

export default function RadioWithHelp() {
  return (
    <Field className="w-fit">
      <RadioGroup aria-label="Who can see it" defaultValue="team">
        <FieldItem>
          <FieldLabel>
            <Radio value="team" /> My team
          </FieldLabel>
          <FieldDescription className="pl-7">Only people in your workspace.</FieldDescription>
        </FieldItem>
        <FieldItem>
          <FieldLabel>
            <Radio value="link" /> Anyone with the link
          </FieldLabel>
          <FieldDescription className="pl-7">They do not need an account.</FieldDescription>
        </FieldItem>
      </RadioGroup>
    </Field>
  );
}
