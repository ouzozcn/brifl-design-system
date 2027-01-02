import { Field, FieldDescription, FieldLabel, Switch } from "@brifl/react";
import { useState } from "react";

export default function ControlledSwitch() {
  const [open, setOpen] = useState(true);

  return (
    <Field className="w-64">
      <FieldLabel>
        <Switch checked={open} onCheckedChange={setOpen} /> Accept responses
      </FieldLabel>
      <FieldDescription>{open ? "The brief is open." : "The brief is closed."}</FieldDescription>
    </Field>
  );
}
