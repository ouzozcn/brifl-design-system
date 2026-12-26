import { InputGroup, InputGroupAddon, InputGroupInput } from "@brifl/react";

export default function UrlInput() {
  return (
    <InputGroup className="max-w-125">
      <InputGroupAddon variant="filled">https://</InputGroupAddon>
      <InputGroupInput aria-label="Portfolio site" placeholder="Your portfolio site" />
      <InputGroupAddon variant="filled">.com</InputGroupAddon>
    </InputGroup>
  );
}
