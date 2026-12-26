import { Field, FieldDescription, FieldError, FieldLabel, Input } from "@brifl/react";

export default function FieldStates() {
  return (
    <div className="flex w-full max-w-102 flex-col gap-6">
      <Field>
        <FieldLabel>Brief name</FieldLabel>
        <Input placeholder="Creative campaign" />
        <FieldDescription>People you share the brief with see this name.</FieldDescription>
      </Field>
      <Field invalid>
        <FieldLabel>E-mail address</FieldLabel>
        <Input type="email" defaultValue="clara@example.com" />
        <FieldError match>We could not find this person</FieldError>
      </Field>
      <Field success>
        <FieldLabel>Workspace name</FieldLabel>
        <Input defaultValue="Schmidt Studio" />
      </Field>
      <Field disabled>
        <FieldLabel>Workspace address</FieldLabel>
        <Input defaultValue="Can’t edit this" />
      </Field>
    </div>
  );
}
