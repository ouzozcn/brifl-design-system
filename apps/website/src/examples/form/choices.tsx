import {
  Checkbox,
  CheckboxGroup,
  Field,
  FieldDescription,
  FieldItem,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
  Radio,
  RadioGroup,
  Switch,
} from "@brifl/react";

export default function BriefSettings() {
  return (
    <div className="flex flex-col gap-8">
      <Field name="deliverables">
        <Fieldset render={<CheckboxGroup defaultValue={["guide"]} />}>
          <FieldsetLegend>Deliverables</FieldsetLegend>
          <FieldItem>
            <FieldLabel>
              <Checkbox value="guide" /> Brandbook guide
            </FieldLabel>
          </FieldItem>
          <FieldItem>
            <FieldLabel>
              <Checkbox value="source" /> Source files
            </FieldLabel>
            <FieldDescription className="pl-7">For example .ai, .psd or .fig</FieldDescription>
          </FieldItem>
        </Fieldset>
      </Field>
      <Field name="visibility">
        <Fieldset render={<RadioGroup defaultValue="team" />}>
          <FieldsetLegend>Who can see it</FieldsetLegend>
          <FieldItem>
            <FieldLabel>
              <Radio value="team" /> My team
            </FieldLabel>
          </FieldItem>
          <FieldItem>
            <FieldLabel>
              <Radio value="link" /> Anyone with the link
            </FieldLabel>
          </FieldItem>
        </Fieldset>
      </Field>
      <Field name="required">
        <FieldLabel>
          <Switch /> Answer is required
        </FieldLabel>
      </Field>
    </div>
  );
}
