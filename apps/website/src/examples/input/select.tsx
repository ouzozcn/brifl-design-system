import {
  InputGroup,
  InputGroupInput,
  InputGroupSelectTrigger,
  Select,
  SelectContent,
  SelectItem,
} from "@brifl/react";

export default function DomainInput() {
  return (
    <InputGroup className="max-w-125">
      <InputGroupInput aria-label="Portfolio site" placeholder="Your portfolio site" />
      <Select defaultValue=".com">
        <InputGroupSelectTrigger aria-label="Domain ending" />
        <SelectContent align="end">
          <SelectItem value=".com">.com</SelectItem>
          <SelectItem value=".net">.net</SelectItem>
          <SelectItem value=".org">.org</SelectItem>
        </SelectContent>
      </Select>
    </InputGroup>
  );
}
