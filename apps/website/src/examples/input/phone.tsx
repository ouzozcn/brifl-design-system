import {
  InputGroup,
  InputGroupInput,
  InputGroupSelectTrigger,
  Select,
  SelectContent,
  SelectItem,
} from "@brifl/react";

export default function PhoneInput() {
  return (
    <InputGroup className="max-w-125">
      <Select defaultValue="+49">
        <InputGroupSelectTrigger aria-label="Country code" />
        <SelectContent>
          <SelectItem value="+49">+49</SelectItem>
          <SelectItem value="+44">+44</SelectItem>
          <SelectItem value="+90">+90</SelectItem>
        </SelectContent>
      </Select>
      <InputGroupInput type="tel" aria-label="Phone number" placeholder="Phone number" />
    </InputGroup>
  );
}
