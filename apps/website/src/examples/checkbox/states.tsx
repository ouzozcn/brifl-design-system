import { Checkbox } from "@brifl/react";

export default function CheckboxStates() {
  return (
    <div className="flex flex-wrap gap-8">
      <Checkbox aria-label="Default" />
      <Checkbox aria-label="Checked" defaultChecked />
      <Checkbox aria-label="Partially checked" indeterminate />
      <Checkbox aria-label="Disabled" disabled />
      <Checkbox aria-label="Disabled and checked" disabled defaultChecked />
    </div>
  );
}
