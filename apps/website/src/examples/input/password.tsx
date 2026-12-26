import { Field, FieldLabel, PasswordInput } from "@brifl/react";

export default function Password() {
  return (
    <Field className="max-w-102">
      <FieldLabel>Password</FieldLabel>
      <PasswordInput placeholder="Password" autoComplete="off" />
    </Field>
  );
}
