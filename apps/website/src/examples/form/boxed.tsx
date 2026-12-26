import { Checkbox, ChoiceField, Fieldset, FieldsetLegend, InlineEdit, Radio, RadioGroup } from "@brifl/react";

export default function BoxedChoices() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <Fieldset>
        <FieldsetLegend>What do you need?</FieldsetLegend>
        <ChoiceField>
          <Checkbox defaultChecked />A logo
        </ChoiceField>
        <ChoiceField>
          <Checkbox />A website
        </ChoiceField>
      </Fieldset>
      <RadioGroup aria-label="How did you find us?" defaultValue="friend" className="flex flex-col gap-4">
        <ChoiceField>
          <Radio value="friend" />A friend told me
        </ChoiceField>
        <ChoiceField render={<div />}>
          <Radio value="other" aria-label="Another way" />
          <InlineEdit aria-label="Your answer" size="sm" placeholder="Type your answer" />
        </ChoiceField>
      </RadioGroup>
    </div>
  );
}
