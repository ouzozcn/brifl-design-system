import { SearchIcon, UserIcon } from "@brifl/icons";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@brifl/react";

export default function InputsWithIcon() {
  return (
    <div className="flex w-full max-w-125 flex-col gap-6">
      <InputGroup>
        <InputGroupAddon>
          <SearchIcon />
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
