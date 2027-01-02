import { Button, Separator } from "@brifl/react";

export default function SeparatorDemo() {
  return (
    <div className="flex w-full max-w-72 flex-col gap-4">
      <Button>Sign in</Button>
      <Separator label="or" />
      <Button variant="secondary">Create an account</Button>
    </div>
  );
}
