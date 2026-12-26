import { InputGroup, InputGroupAddon, InputGroupInput } from "@brifl/react";
import { MagnifyingGlassIcon, UserIcon } from "@phosphor-icons/react";

export default function InputsWithIcon() {
  return (
    <div className="flex w-full max-w-125 flex-col gap-6">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon />
        </InputGroupAddon>
        <InputGroupInput aria-label="Search" placeholder="A good search starts with a good question" />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <UserIcon />
        </InputGroupAddon>
        <InputGroupInput type="email" aria-label="E-mail address" placeholder="E-mail address" />
      </InputGroup>
    </div>
  );
}
