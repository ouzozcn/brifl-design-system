import { Select, SelectContent, SelectItem, SelectTrigger } from "@brifl/react";

const fields = [
  { value: "ux", label: "User Experience Design" },
  { value: "ui", label: "User Interface Design" },
  { value: "product", label: "Product Design" },
  { value: "industrial", label: "Industrial Design" },
];

export default function MultipleSelect() {
  return (
    <Select items={fields} multiple defaultValue={["product"]}>
      <SelectTrigger className="max-w-125" aria-label="Fields of design" placeholder="Select multiple options" />
      <SelectContent hideChosen>
        {fields.map(({ value, label }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
