import { Checkbox, CheckboxGroup, Field, FieldItem, FieldLabel } from "@brifl/react";
import { useState } from "react";

const files = ["Brandbook guide", "Source files", "Mockup images"];

export default function SelectAll() {
  const [selected, setSelected] = useState(["Source files"]);

  return (
    <Field className="w-fit">
      <CheckboxGroup aria-label="Files" value={selected} onValueChange={setSelected} allValues={files}>
        <FieldItem>
          <FieldLabel>
            <Checkbox parent /> All files
          </FieldLabel>
        </FieldItem>
        {files.map((file) => (
          <FieldItem key={file} className="pl-8">
            <FieldLabel>
              <Checkbox value={file} /> {file}
            </FieldLabel>
          </FieldItem>
        ))}
      </CheckboxGroup>
    </Field>
  );
}
