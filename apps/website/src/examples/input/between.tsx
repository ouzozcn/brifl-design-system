import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupSelectTrigger,
  Select,
  SelectContent,
  SelectItem,
} from "@brifl/react";

export default function Between() {
  return (
    <InputGroup role="group" aria-label="Budget" className="max-w-125">
      <InputGroupAddon>Between</InputGroupAddon>
      <InputGroupInput aria-label="Lowest budget" inputMode="numeric" placeholder="Min" />
      <InputGroupAddon>and</InputGroupAddon>
      <InputGroupInput aria-label="Highest budget" inputMode="numeric" placeholder="Max" />
      <Select defaultValue="EUR">
        <InputGroupSelectTrigger aria-label="Currency" />
        <SelectContent align="end">
          <SelectItem value="EUR">EUR</SelectItem>
          <SelectItem value="TRY">TRY</SelectItem>
          <SelectItem value="USD">USD</SelectItem>
        </SelectContent>
      </Select>
    </InputGroup>
  );
}
