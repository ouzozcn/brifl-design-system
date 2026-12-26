import { Button, Field, FieldError, FieldLabel, Form, Input } from "@brifl/react";
import { useState } from "react";

export default function InviteForm() {
  const [invited, setInvited] = useState("");

  return (
    <Form className="w-full max-w-102" onFormSubmit={(values) => setInvited(String(values.email))}>
      <Field name="name">
        <FieldLabel>Name</FieldLabel>
        <Input required />
        <FieldError match="valueMissing">Enter a name</FieldError>
      </Field>
      <Field name="email">
        <FieldLabel>E-mail address</FieldLabel>
        <Input type="email" required />
        <FieldError match="valueMissing">Enter an e-mail address</FieldError>
        <FieldError match="typeMismatch">Enter an address like name@example.com</FieldError>
      </Field>
      <Button type="submit" className="self-start">
        Send invite
      </Button>
      <p role="status">{invited && `Thanks. This demo does not send an e-mail to ${invited}.`}</p>
    </Form>
  );
}
