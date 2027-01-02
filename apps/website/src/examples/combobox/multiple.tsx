import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, Field, FieldLabel } from "@brifl/react";

const skills = ["Animation", "Branding", "Copywriting", "Illustration", "Packaging", "Photography", "Web design"];

export default function MultipleCombobox() {
  return (
    <Field name="skills" className="max-w-sm">
      <FieldLabel>Skills</FieldLabel>
      <Combobox items={skills} multiple defaultValue={["Branding", "Illustration"]}>
        <ComboboxInput placeholder="Choose skills" />
        <ComboboxContent>
          {(skill: string) => (
            <ComboboxItem key={skill} value={skill}>
              {skill}
            </ComboboxItem>
          )}
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
