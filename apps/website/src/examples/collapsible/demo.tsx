import { Collapsible, CollapsibleContent, CollapsibleTrigger, Field, FieldLabel, Input } from "@brifl/react";

export default function CollapsibleDemo() {
  return (
    <Collapsible className="max-w-80" defaultOpen>
      <CollapsibleTrigger>Advanced settings</CollapsibleTrigger>
      <CollapsibleContent>
        <Field name="address">
          <FieldLabel>Web address</FieldLabel>
          <Input placeholder="spring-campaign" />
        </Field>
      </CollapsibleContent>
    </Collapsible>
  );
}
