import { Input } from "@brifl/react";

export default function InputStates() {
  return (
    <div className="flex w-full max-w-125 flex-col gap-6">
      <Input aria-label="Title" placeholder="This is a basic text field" />
      <Input aria-label="Filled title" defaultValue="I am going to be a good title" />
      <Input aria-label="Disabled title" disabled defaultValue="Can’t edit this" />
    </div>
  );
}
