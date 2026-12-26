import { Select, SelectContent, SelectItem, SelectTrigger } from "@brifl/react";

const fields = [
  { value: "ux", label: "User Experience Design" },
  { value: "ui", label: "User Interface Design" },
  { value: "product", label: "Product Design" },
  { value: "industrial", label: "Industrial Design" },
];

export default function RadioSelect() {
  return (
    <Select items={fields} defaultValue="ui">
      <SelectTrigger className="max-w-sm" aria-label="Field of design" />
      <SelectContent indicator="radio">
        {fields.map(({ value, label }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
