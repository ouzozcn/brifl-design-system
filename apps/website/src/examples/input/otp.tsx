import { Field, FieldDescription, FieldLabel, OtpInput, toast } from "@brifl/react";

export default function OtpInputExample() {
  return (
    <Field name="code" className="w-fit">
      <FieldLabel>Code</FieldLabel>
      <OtpInput groupSize={3} onValueComplete={() => toast.success("Code checked")} />
      <FieldDescription>We sent it to your e-mail address.</FieldDescription>
    </Field>
  );
}
